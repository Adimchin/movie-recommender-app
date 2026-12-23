import MoviesCarousel from "../../../../components/MoviesCarousel";
import type { Movie, PagedResponse } from "../../../../service/tmdb";

type PopularMoviesImgsProp = {
  popularMovies: PagedResponse<Movie> | null;
};

function PopularMoviesImgs({ popularMovies }: PopularMoviesImgsProp) {
  const mainPopularMovies = popularMovies?.results.filter(
    (_movie, index) => index <= 7 && index !== 6,
  );

  return <MoviesCarousel movies={mainPopularMovies} />;
}

export default PopularMoviesImgs;
