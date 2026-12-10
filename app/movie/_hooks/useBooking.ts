"use client";
import { useCallback, useEffect, useState } from "react";

export const useBooking = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date());
  const [isChooseSeat, setIsChooseSeat] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const pickDate = (date: Date) => {
    setSelectedDate(date);
    setIsChooseSeat(false);
    setSelectedSeats([]);
  };

  const reset = useCallback(() => {
    setSelectedDate(new Date());
    setIsChooseSeat(false);
    setSelectedSeats([]);
  }, []);
  useEffect(() => reset, [reset]);

  const toggleSeat = (seat: string) => setSelectedSeats((prev) => (prev.includes(seat) ? prev.filter((s) => s !== seat) : prev.length >= 8 ? prev : [...prev, seat]));
  return {
    selectedDate,
    pickDate,
    isChooseSeat,
    setIsChooseSeat,
    selectedSeats,
    toggleSeat,
  };
};
