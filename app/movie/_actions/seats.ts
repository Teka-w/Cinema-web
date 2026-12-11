"use server";

import { list } from "@vercel/blob";
import { isValidShowing, showingPrefix } from "@/lib/seats";

export const getTakenSeats = async (movieId: number, date: string, time: string) => {
  if (!isValidShowing(date, time)) return [];
  const { blobs } = await list({ prefix: showingPrefix(movieId, date, time) });
  return blobs.map((b) => b.pathname.split("/").pop()!.replace(".json", ""));
};