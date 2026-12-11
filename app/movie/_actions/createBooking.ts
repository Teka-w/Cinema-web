"use server";

import { del, list, put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { bookingSchema } from "@/schema/register.schema";
import { isValidSeat, isValidShowing, seatPath } from "@/lib/seats";
import type { Booking } from "@/lib/booking-storage";

const writeJson = (pathname: string, data: unknown) => put(pathname, JSON.stringify(data), { access: "private", contentType: "application/json" });

const release = async (pathnames: string[]) => {
  if (pathnames.length > 0) await del(pathnames);
};

export const createBooking = async (input: Omit<Booking, "id">) => {
  const parsed = bookingSchema.safeParse({ name: input.name, phoneNumber: input.phoneNumber });
  const seatsOk = input.seatItems.length > 0 && input.seatItems.every(({ seat }) => isValidSeat(seat));

  if (!parsed.success || !seatsOk || !isValidShowing(input.date, input.time)) {
    return { ok: false as const, error: "Invalid details." };
  }

  const id = randomUUID();
  const claimed: string[] = [];

  try {
    for (const { seat } of input.seatItems) {
      const pathname = seatPath(input.movieId, input.date, input.time, seat);
      try {
        await writeJson(pathname, { bookingId: id });
        claimed.push(pathname);
      } catch (error) {
        const { blobs } = await list({ prefix: pathname });
        if (blobs.some((b) => b.pathname === pathname)) {
          await release(claimed);
          return { ok: false as const, error: `Seat ${seat} was just taken. Please pick another.` };
        }
        throw error;
      }
    }

    await writeJson(`bookings/${id}.json`, { ...input, id });
    return { ok: true as const, id };
  } catch {
    await release(claimed);
    return { ok: false as const, error: "Something went wrong. Please try again." };
  }
};