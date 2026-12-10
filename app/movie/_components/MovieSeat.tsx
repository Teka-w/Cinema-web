import { Armchair } from "lucide-react";

type MovieSeatProps = {
  movie: ScreeningMovie;
};

export const MovieSeat = ({ movie }: MovieSeatProps) => {
  return (
    <div className="min-w-0 lg:flex-1">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary dark:text-stone-200">02</span>
        <h2 className="text-xl font-semibold">Find your favorite seat</h2>
        <span className="ml-auto text-xs text-muted-foreground">Hall {movie.hall}</span>
      </div>
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
        <Armchair className="size-8 mb-4 text-muted-foreground" />
        <p className="font-medium">First, choose your showtime.</p>
        <p className="mt-2 text-sm text-muted-foreground">Then make yourself comfortable.</p>
      </div>
    </div>
  );
};
