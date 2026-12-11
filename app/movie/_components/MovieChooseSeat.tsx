import { HALLS, PRICES } from "@/constants/halls";
import { X } from "lucide-react";

type MovieChooseSeatProps = {
  movie: ScreeningMovie;
  selectedSeats: string[];
  takenSeats: string[];
  onToggle: (seat: string) => void;
};

export const MovieChooseSeat = ({ movie, selectedSeats, onToggle, takenSeats }: MovieChooseSeatProps) => {
  const hall: Hall = HALLS[movie.hall];
  const totalSeats = hall.rows * hall.columns - hall.removed.length;

  return (
    <div className="min-w-0 lg:flex-1">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">02</span>
        <h2 className="text-xl font-semibold">Find your favorite seat</h2>
        <span className="ml-auto text-xs text-muted-foreground">Hall {movie.hall}</span>
      </div>
      <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
        <div className="w-max min-w-100 mx-auto">
          <div className="mx-auto mb-10 w-4/5">
            <div className="h-8 rounded-t-full border-t-2 border-[#FF6467] bg-linear-to-b from-primary/10 to-transparent"></div>
            <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Screen this way</p>
          </div>
          <div className="space-y-2">
            {Array.from({ length: hall.rows }, (_, index) => {
              const rowLabel = String.fromCharCode(65 + index);
              const isVip = hall.vipRows.includes(rowLabel);

              return (
                <div className={`flex items-center justify-center gap-2 rounded-lg px-2 py-1 ${isVip ? "bg-amber-500/10" : ""}`} key={`row-${index}`}>
                  <span className="flex w-8 flex-col items-center text-xs text-muted-foreground">
                    {rowLabel}
                    {isVip && <span className="font-bold text-amber-800 dark:text-amber-300">VIP</span>}
                  </span>
                  <div className="flex items-center justify-center gap-2 rounded-lg px-2 py-1">
                    {Array.from({ length: hall.columns }, (_, columnIndex) => {
                      const seatId = rowLabel + (columnIndex + 1);
                      const isTaken = takenSeats.includes(seatId);
                      {
                        isTaken ? <X className="size-3.5" /> : columnIndex + 1;
                      }
                      const isSelected = selectedSeats.includes(seatId);
                      const aisleGap = hall.aislesAfter.includes(columnIndex + 1) ? "mr-5" : "";
                      if (hall.removed.includes(seatId)) {
                        return <div key={seatId} className={`size-8 shrink-0 ${aisleGap}`} />;
                      }
                      return (
                        <div key={seatId} className={aisleGap}>
                          <button
                            disabled={isTaken}
                            onClick={() => onToggle(seatId)}
                            aria-pressed={isSelected}
                            aria-label={`Seat ${seatId}${isTaken ? ", taken" : ""}`}
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-t-lg rounded-b border-b-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring
                            ${
                              isTaken
                                ? "cursor-not-allowed border-zinc-700 bg-zinc-800/50 text-zinc-600"
                                : isSelected
                                  ? "border-zinc-300 bg-white font-bold text-black ring-1 ring-zinc-400"
                                  : isVip
                                    ? "border-amber-500/60 bg-amber-500/15 text-foreground hover:bg-amber-500/30"
                                    : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40"
                            }`}
                          >
                            {isTaken ? <X className="size-3.5" /> : columnIndex + 1}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <span className="flex w-8 flex-col items-center text-xs text-muted-foreground">{rowLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs text-muted-foreground">
        {[
          ["Available", "bg-zinc-500/30"],
          ["Selected", "bg-primary"],
          ["Taken", "bg-zinc-800"],
          [`VIP · ₮ ${PRICES.vip.toLocaleString()}`, "bg-amber-500/20 ring-1 ring-inset ring-amber-600/70"],
        ].map(([label, box]) => (
          <span key={label} className="flex items-center gap-2">
            <span className={`h-3 w-3 rounded ${box}`} />
            {label}
          </span>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-muted-foreground">
        {totalSeats} seats · Standard ₮ {PRICES.standart.toLocaleString()} · Select up to 8 · Use arrow keys to move between seats
      </p>
    </div>
  );
};