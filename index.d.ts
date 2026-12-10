type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  backdrop_path: string | null;
  poster_path: string | null;
  id: number;
  title: string;
  overview: string;
  genre_ids: number[];
  vote_average: number;
  release_date: string;
};

type ScreeningMovie = Movie & {
  hall: "A" | "B" | "C" | "D" | "E";
  time: string;
};

type CastMember = {
  id: number;
  name: string;
};
