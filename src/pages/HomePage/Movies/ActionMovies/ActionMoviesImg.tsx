import MoviesCarousel from "../../../../components/MoviesCarousel";
import type { Movie } from "../../../../service/tmdb";

type ActionMoviesImgsProp = {
  actionMovies: Movie[];
};

function ActionMoviesImgs({ actionMovies }: ActionMoviesImgsProp) {
  const mainActionMovies = actionMovies.filter(
    (_movie, index) => index <= 7 && index !== 6,
  );

  return <MoviesCarousel movies={mainActionMovies} />;
}

export default ActionMoviesImgs;
