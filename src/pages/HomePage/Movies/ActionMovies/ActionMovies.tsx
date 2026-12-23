import { ArrowRight } from "lucide-react";
import { CarouselSkeleton } from "../../../../components/Skeletons";
import { Link } from "react-router";
import ActionMoviesImgs from "./ActionMoviesImg";
import type { Movie } from "../../../../service/tmdb";

type ActionMoviesProp = {
  actionMovies: Movie[];
  isLoading?: boolean;
};

function ActionMovies({ actionMovies, isLoading }: ActionMoviesProp) {
 

  return (
    <section className="mt-8 p-5 md:pl-13 relative group/slide-arrows group/see-more">
      <div className="flex items-center">
        <div className="text-white font-bold text-lg mb-3 grow md:text-2xl">
          Action Movies
        </div>
        <div className="text-white/50 cursor-pointer flex gap-1 items-center relative z-1 transition-all duration-300 ease-in-out opacity-0 -translate-x-10 group-hover/see-more:opacity-100 group-hover/see-more:translate-0">
          <Link to={"/see-more?category=action"} className="flex gap-1">
            <div className="text-sm font-semibold">SEE MORE</div>
            <ArrowRight size={17} strokeWidth={2} />
          </Link>
        </div>
      </div>
        {/*Popular Movies Imgs*/}
        {isLoading ? <CarouselSkeleton /> : <ActionMoviesImgs
          actionMovies={actionMovies}
        />}
    </section>
  );
}

export default ActionMovies;
