import { notFound } from "next/navigation";
import { MovieDetailHero } from "@/app/movie/_components/MovieDetailHero";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { getMovieDetails } from "../_lib/tmdb";
import { MovieShowTime } from "@/app/movie/_components/MovieShowTime";
import type { Metadata } from "next";

export const generateMetadata = async ({ params }: PageProps<"/movie/[id]">): Promise<Metadata> => {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  const movie = movies.find((m) => m.id === Number(id));

  return { title: movie?.title ?? "Movie", description: movie?.overview };
};

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();
  return movies.map((movie) => ({ id: movie.id.toString() }));
};

const MovieDetail = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;
  const [movies, { runtime, cast, trailerKey }] = await Promise.all([getNowPlayingMovies(), getMovieDetails(id)]);
  const movie = movies.find((m) => m.id === Number(id));

  if (!movie) notFound();

  return (
    <div>
      <MovieDetailHero movie={movie} runtime={runtime} cast={cast} trailerKey={trailerKey} />
      <MovieShowTime movie={movie} />
    </div>
  );
};

export default MovieDetail;
