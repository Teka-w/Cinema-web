"use client";

import { Button } from "@/components/ui/button";
import { MovieSeat } from "./MovieSeat";
import { MovieBookingSummary } from "./MovieBookingSummary";
import { MovieChooseSeat } from "./MovieChooseSeat";
import { addDays, format, isPast, isSameDay, isToday, isTomorrow } from "date-fns";
import { useBooking } from "../_hooks/useBooking";
import { useTakenSeats } from "../_hooks/useTakenSeats";

const today = new Date();
const next7Days = Array.from({ length: 7 }, (_, i) => {
  const date = addDays(today, i);
  const label = isToday(date) ? "TODAY" : isTomorrow(date) ? "TOMORROW" : format(date, "EEE");
  return { date, label, displayDate: format(date, "MMM d"), iso: format(date, "yyyy-MM-dd") };
});

function isSlotStarted(selectedDate: Date, time: string) {
  if (!isToday(selectedDate)) return false;
  const [hours, minutes] = time.split(":").map(Number);
  return isPast(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate(), hours, minutes));
}

export const MovieShowTime = ({ movie }: { movie: ScreeningMovie }) => {
  const { selectedDate, pickDate, isChooseSeat, setIsChooseSeat, selectedSeats, toggleSeat } = useBooking();

  const hasStarted = isSlotStarted(selectedDate, movie.time);
  const showChooseSeat = isChooseSeat && !hasStarted;
  const takenSeats = useTakenSeats(movie.id, format(selectedDate, "yyyy-MM-dd"), movie.time, showChooseSeat);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 pb-28 sm:px-8 lg:pb-12">
      <section className="scroll-mt-24">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">01</span>
          <h2 className="text-xl font-semibold">Pick your moment</h2>
          <span className="ml-auto text-xs text-muted-foreground">Asia/Ulaanbaatar</span>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {next7Days.map((day) => (
            <Button
              key={day.iso}
              type="button"
              variant={isSameDay(selectedDate, day.date) ? "default" : "outline"}
              onClick={() => {
                pickDate(day.date);
              }}
              className="h-16 min-w-24 flex-col rounded-xl px-3"
            >
              <span className="text-xs uppercase opacity-70">{day.label}</span>
              <span className="font-medium">{day.displayDate}</span>
            </Button>
          ))}
        </div>

        <Button type="button" disabled={hasStarted} variant="outline" onClick={() => setIsChooseSeat(true)} className="h-12 gap-2 px-4">
          <span>{movie.time}</span>
          {hasStarted && <span className="text-xs opacity-75">Started</span>}
        </Button>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:flex">
          {showChooseSeat  ? <MovieChooseSeat movie={movie} selectedSeats={selectedSeats} takenSeats={takenSeats} onToggle={toggleSeat} /> : <MovieSeat movie={movie} />}
          <MovieBookingSummary movie={movie} date={selectedDate} seats={selectedSeats} timePicked={showChooseSeat} />
        </div>
      </section>
    </div>
  );
};
