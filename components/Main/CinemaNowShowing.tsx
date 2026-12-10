"use client";
import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { hallIds } from "@/constants/halls";
import { Button } from "../ui/button";
import { MovieCard } from "./MovieCard";
import { MovieSearch } from "./MovieSearch";

type CinemaNowShowingProps = { movies: ScreeningMovie[] };

export const CinemaNowShowing = ({ movies }: CinemaNowShowingProps) => {
  const [query, setQuery] = useState("");
  const [hall, setHall] = useState<string>("All");

  const visible = movies.filter(
    (movie) =>
      (hall === "All" || movie.hall === hall) &&
      movie.title.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section id="now-showing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl font-medium tracking-tight">
          Now Showing
          <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">{visible.length} movies</span>
        </h2>
        <MovieSearch value={query} onChange={setQuery} />
      </div>

      <div className="mb-7 flex flex-wrap items-center gap-2 border-b pb-5">
        <SlidersHorizontal className="mr-2 size-4 text-muted-foreground" />
        {["All", ...hallIds].map((id) => (
          <Button
            key={id}
            type="button"
            variant={hall === id ? "default" : "outline"}
            aria-pressed={hall === id}
            onClick={() => setHall(id)}
            className="rounded-full text-[12.8px]"
          >
            {id === "All" ? "All halls" : `Hall ${id}`}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed py-20 text-center">
          <p className="text-lg font-semibold">No movies found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a different title or hall.</p>
          <Button className="size-4 text-primary underline-offset-4 hover:underline h-8 bg-transparent hover:bg-transparent" onClick={() => {
            setQuery("");
            setHall("All");
          }}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {visible.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
};