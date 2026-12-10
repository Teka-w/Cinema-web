import { Button } from "../ui/button";
import { Armchair, ArrowRight, CalendarDays, Star } from "lucide-react";
import { getGenreNames } from "@/constants/genres";
import Link from "next/link";

type CinemaHeroProps = { movie: Movie };

export const CinemaHero = ({ movie }: CinemaHeroProps) => (
  <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
    {movie.backdrop_path && <img src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt="" className="absolute inset-0 size-full object-cover object-center" />}
    <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent" />
    <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent" />
    <div className="relative flex min-h-104 justify-end max-w-3xl flex-col items-start px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16">
      <p className="mb-6 inline-flex items-center gap-2 text-stone-100 text-xs font-semibold uppercase tracking-widest">
        <span className="h-0.5 w-8 bg-red-800"></span> Featured screening
      </p>
      <h1 className="max-w-xl text-5xl font-black leading-none tracking-tighter sm:text-7xl">{movie.title}</h1>
      <div className="mt-5 flex items-center gap-3 text-sm text-zinc-300">
        <Star className="size-3.5 fill-current" />
        <span className="font-semibold text-white">{movie.vote_average.toFixed(1)}</span>
        <span className="text-zinc-600">|</span>
        <span>{getGenreNames(movie.genre_ids).join(" · ")}</span>
      </div>
      <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-7 text-zinc-300">{movie.overview}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/movie/${movie.id}`}>
          <Button className="cursor-pointer pl-2 h-12 bg-red-900 px-6 text-white hover:bg-red-950">
            <Armchair className="size-4.5" /> Get tickets <ArrowRight className="size-4.5" />
          </Button>
        </Link>
        <Link href="#now-showing" className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10">
          <CalendarDays className="size-4.5" /> Browse lineup
        </Link>
      </div>
    </div>
  </section>
);
