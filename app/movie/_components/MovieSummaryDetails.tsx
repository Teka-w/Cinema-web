import { Armchair } from "lucide-react";
import { format } from "date-fns";

export type SeatItem = { seat: string; price: number };

export type SummaryDetailsProps = {
  movie: ScreeningMovie;
  date: Date;
  timePicked: boolean;
  seatItems: SeatItem[];
  total: number;
};

export const MovieSummaryDetails = ({ movie, date, timePicked, seatItems, total }: SummaryDetailsProps) => (
  <div className="space-y-5">
    <div className="flex items-center gap-2 text-sm font-semibold">
      <Armchair className="size-4.5 text-red-500" />
      Your selection
    </div>
    <p className="text-sm text-muted-foreground">
      {format(date, "EEE, MMM d, yyyy")} · {timePicked ? movie.time : "Choose a showtime"} · Hall {movie.hall}
    </p>
    <div className="flex flex-wrap gap-2">
      {seatItems.length === 0 ? (
        <p className="text-sm text-muted-foreground">Your perfect seats are waiting.</p>
      ) : (
        seatItems.map(({ seat, price }) => (
          <span key={seat} className="rounded-lg border border-[#9F0712] px-3 py-2 text-xs text-primary dark:text-stone-200">
            {seat} · ₮ {price.toLocaleString()}
          </span>
        ))
      )}
    </div>
    <div className="flex items-center justify-between border-t pt-4">
      <span className="text-sm text-muted-foreground">
        {seatItems.length} {seatItems.length === 1 ? "seat" : "seats"}
      </span>
      <strong className="text-2xl">₮ {total.toLocaleString()}</strong>
    </div>
  </div>
);