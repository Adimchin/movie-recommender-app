import MoviesCarousel from "../../../components/MoviesCarousel";
import type { Movie } from "../../../service/tmdb";

function MoreMovies({ moreMovies }: { moreMovies: Movie[] }) {
  return <MoviesCarousel movies={moreMovies} />;
}

export default MoreMovies;
