import { Link } from "react-router";
import PopularMoviesImgs from "./PopularMoviesImgs";
import { ArrowRight } from "lucide-react";
import { CarouselSkeleton } from "../../../../components/Skeletons";
import type { Movie, PagedResponse } from "../../../../service/tmdb";

type PopularMoviesProp = {
  popularMovies: PagedResponse<Movie> | null;
  isLoading?: boolean;
};

function PopularMovies({ popularMovies, isLoading }: PopularMoviesProp) {

  return (
    <section className="mt-17 p-5 md:pl-13 relative group/slide-arrows group/see-more">
      <div className="flex items-center">
        <div className="text-white font-bold text-lg mb-3 grow md:text-2xl">
          Popular Movies
        </div>
        <div className="text-white/50 cursor-pointer flex gap-1 items-center relative transition-all duration-300 ease-in-out opacity-0 -translate-x-10 group-hover/see-more:opacity-100 group-hover/see-more:translate-0">
          <Link to={"/see-more?category=popular"} className="flex gap-1">
            <div className="text-sm font-semibold">SEE MORE</div>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </div>

        {/*Popular Movies Imgs*/}
        {isLoading ? <CarouselSkeleton /> : <PopularMoviesImgs
          popularMovies={popularMovies}
        />}

    </section>
  );
}

export default PopularMovies;
