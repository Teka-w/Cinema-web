import { get } from "@vercel/blob";
import type { Booking } from "@/lib/booking-storage";

export const getBooking = async (id: string): Promise<Booking | null> => {
  const result = await get(`bookings/${id}.json`, { access: "private" });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  return (await new Response(result.stream).json()) as Booking;
};

export const getCheckIn = async (ticketId: string): Promise<{ checkedInAt: string } | null> => {
  const result = await get(`checkins/${ticketId}.json`, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  return (await new Response(result.stream).json()) as { checkedInAt: string };
};