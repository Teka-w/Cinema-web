"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HALLS, PRICES } from "@/constants/halls";
import { MovieBooking } from "./MovieBooking";
import { MovieSummaryDetails } from "./MovieSummaryDetails";
import { MovieMobileSummary } from "./MovieMobileSummary";

type SummaryProps = { movie: ScreeningMovie; date: Date; seats: string[]; timePicked: boolean };

export const MovieBookingSummary = ({ movie, date, seats, timePicked }: SummaryProps) => {
  const [open, setOpen] = useState(false);
  const hall: Hall = HALLS[movie.hall];
  const priceOf = (seat: string) => (hall.vipRows.includes(seat[0]) ? PRICES.vip : PRICES.standart);
  const seatItems = seats.map((seat) => ({ seat, price: priceOf(seat) }));
  const total = seatItems.reduce((sum, item) => sum + item.price, 0);
  const details = { movie, date, timePicked, seatItems, total };

  return (
    <>
      <div className="hidden lg:block lg:w-75 lg:shrink-0">
        <div className="sticky top-28 space-y-5 rounded-2xl border bg-card p-6">
          <MovieSummaryDetails {...details} />
          <Button onClick={() => setOpen(true)} disabled={seats.length === 0} className="pl-2 h-12 w-full">
            Continue <ArrowRight className="size-4" />
          </Button>
          <p className="text-center text-xs text-muted-foreground">Seats are reserved when you confirm your booking.</p>
        </div>
      </div>

      <MovieMobileSummary details={details} onContinue={() => setOpen(true)} />

      <MovieBooking open={open} onOpenChange={setOpen} movie={movie} date={date} seatItems={seatItems} total={total} />
    </>
  );
};