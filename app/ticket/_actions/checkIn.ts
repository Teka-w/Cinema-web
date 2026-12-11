"use server";

import { put } from "@vercel/blob";
import { getBooking, getCheckIn } from "@/lib/booking";

export const checkInTicket = async (ticketId: string, pin: string) => {
  if (!process.env.STAFF_PIN || pin !== process.env.STAFF_PIN) {
    return { ok: false as const, error: "Wrong PIN." };
  }
  if (!(await getBooking(ticketId))) return { ok: false as const, error: "Ticket not found." };

  const checkedInAt = new Date().toISOString();
  try {
    await put(`checkins/${ticketId}.json`, JSON.stringify({ ticketId, checkedInAt }), {
      access: "private",
      contentType: "application/json",
    });
    return { ok: true as const, checkedInAt };
  } catch {
    const existing = await getCheckIn(ticketId);
    return { ok: false as const, error: existing ? "This ticket is already checked in." : "Something went wrong." };
  }
};