import Link from "next/link";
import { Star, ArrowUpRight, Clock3 } from "lucide-react";
import { getGenreNames } from "@/constants/genres";

type MovieCardProps = {
  movie: ScreeningMovie;
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card pb-4 shadow-sm transition outline-none hover:border-primary/60 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-2/3 overflow-hidden bg-muted">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt=""
            className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          Hall {movie.hall}
        </span>

        <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md bg-black/50 px-2 py-1 text-xs text-white">
          <Star className="size-3 fill-current text-stone-200" /> {movie.vote_average.toFixed(1)}
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-primary p-2 text-primary-foreground opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <ArrowUpRight className="size-4.5" />
        </span>
      </div>

      <p className="mx-3 mt-3 line-clamp-1 text-base font-semibold leading-snug group-hover:text-primary dark:group-hover:text-stone-200">
        {movie.title}
      </p>
      <p className="mx-3 mb-3 mt-1 line-clamp-1 text-xs text-muted-foreground">
        {getGenreNames(movie.genre_ids).join(" · ")}
      </p>
      <p className="mx-3 mt-auto flex items-center gap-1.5 border-t border-dashed pt-3 text-xs text-muted-foreground">
        <Clock3 className="size-3.5 text-primary" />
        Daily · {movie.time}
      </p>
    </Link>
  );
};