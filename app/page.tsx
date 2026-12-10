import { CinemaHero } from "@/components/Main/CinemaHero";
import { CinemaNowShowing } from "@/components/Main/CinemaNowShowing";
import { getNowPlayingMovies } from "@/lib/tmdb";

const HomePage = async () => {
  const movies = await getNowPlayingMovies();
  const featured = movies.find((m) => m.backdrop_path) ?? movies[0];
  
  
  return (
    <div>
      {featured && <CinemaHero movie={featured} />}
      <CinemaNowShowing movies={movies} />
    </div>
  );
};

export default HomePage;