"use client";

import { useEffect, useState } from "react";
import { getTakenSeats } from "../_actions/seats";

export const useTakenSeats = (movieId: number, date: string, time: string, enabled: boolean) => {
  const [result, setResult] = useState<{ key: string; seats: string[] }>({ key: "", seats: [] });
  const key = `${movieId}|${date}|${time}`;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    const load = () =>
      getTakenSeats(movieId, date, time).then((seats) => {
        if (!cancelled) setResult({ key, seats });
      });

    load();
    const timer = setInterval(load, 15_000); 
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [movieId, date, time, enabled, key]);

  return result.key === key ? result.seats : [];
};