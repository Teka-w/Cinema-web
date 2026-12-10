import { requestMovieData } from "@/lib/tmdb";
import { cache } from "react";

type Video = {
  key: string;
  site: string;
  type: string;
  official: boolean;
};

const pickTrailerKey = (videos: Video[]) => {
  const youtube = videos.filter((v) => v.site === "YouTube");

  return (
    youtube.find((v) => v.type === "Trailer" && v.official) ??
    youtube.find((v) => v.type === "Trailer") ??
    youtube[0]
  )?.key;
};

export const getMovieDetails = cache(async (id: string) => {
  const [details, credits, videos] = await Promise.all([
    requestMovieData<{ runtime: number }>(id),
    requestMovieData<{ cast: CastMember[] }>(`${id}/credits`),
    requestMovieData<{ results: Video[] }>(`${id}/videos`),
  ]);

  return {
    runtime: details.runtime,
    cast: credits.cast ?? [],
    trailerKey: pickTrailerKey(videos.results ?? []),
  };
});