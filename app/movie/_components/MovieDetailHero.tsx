import Link from "next/link";
import { ArrowLeft, Clock3, Star } from "lucide-react";
import { getGenreNames } from "@/constants/genres";
import { TrailerButton } from "./MovieTrailerButton";

type MovieDetailHeroProps = {
  movie: ScreeningMovie;
  runtime: number;
  cast: CastMember[];
  trailerKey?: string;
};

const formatRuntime = (min: number) => `${min}min`;

export const MovieDetailHero = ({ movie, runtime, cast, trailerKey }: MovieDetailHeroProps) => {
  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      {movie.backdrop_path && <img src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt="" className="absolute inset-0 size-full object-cover object-center opacity-25" />}
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950 to-transparent"></div>
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white">
          <ArrowLeft className="size-3.75" />
          Back to movies
        </Link>
        <div className="flex items-end gap-6 sm:gap-10">
          <div className="relative hidden aspect-2/3 w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">
            {movie.poster_path && <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="" className="absolute inset-0 size-full object-cover" />}
          </div>
          <div className="max-w-2xl py-3">
            <span className="inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 whitespace-nowrap border-white/20 bg-black/60 text-xs font-semibold tracking-widest text-white uppercase">
              Hall {movie.hall}
            </span>
            <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl text-balance">{movie.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
              <Star className="size-3.5 fill-current text-stone-200" /> {movie.vote_average.toFixed(1)}
              {runtime > 0 && (
                <>
                  <span className="text-zinc-600">|</span>
                  <Clock3 className="size-3.5" />
                  <span>{formatRuntime(runtime)}</span>
                </>
              )}
              <span className="text-zinc-600">|</span>
              <span>{getGenreNames(movie.genre_ids).join(" · ")}</span>
            </div>
            <p className="mt-5 text-sm leading-7 text-zinc-300">{movie.overview}</p>
            <p className="my-5 text-xs leading-6 text-zinc-400">
              <span className="text-white font-bold">Starring</span>{" "}
              {cast
                .slice(0, 5)
                .map((person) => person.name)
                .join(" · ")}
            </p>
            {trailerKey && <TrailerButton videoKey={trailerKey} title={movie.title} />}
          </div>
        </div>
      </div>
    </section>
  );
};
