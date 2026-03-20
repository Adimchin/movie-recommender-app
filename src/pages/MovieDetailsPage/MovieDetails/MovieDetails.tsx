import { Link } from "react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { fetchKeywords } from "../../../service/tmdb";
import { fetchMovieCrew_CastData } from "../../../service/tmdb";
import { fetchPopularMovies } from "../../../service/tmdb";
import { useEffect, useState } from "react";
import SideDetails from "./SideDetails";
import OverView from "./Overview";
import Casts from "./Casts";
import MoreMovies from "./MoreMovies";
import { handleLeftButtonClick } from "../../../utils/sliderControl";

type MovieDetailsProp = {
  movie: any;
};

function MovieDetails({ movie }: MovieDetailsProp) {
  const [keywords, setKeywords] = useState<any>(null);
  const [crew_castData, setCrew_castData] = useState<any>(null);
  const [moreMovies, setMoreMovies] = useState<any>([]);
  //refactor slider
  const [sliderRef , setSliderRef] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!movie) return;
    const fetchDatas = async () => {
      const [keywords, crew_castData, moreMovies] = await Promise.all([
        fetchKeywords(movie?.id),
        fetchMovieCrew_CastData(movie?.id),
        fetchPopularMovies(2),
      ]);
      setKeywords(keywords);
      setCrew_castData(crew_castData);
      setMoreMovies(moreMovies?.results);
    };
    fetchDatas();
  }, [movie]);

  return (
    <div className="mt-8 mx-5 md:flex md:flex-col md:items-center">
      <div className="md:max-w-185 lg:max-w-300  lg:grid lg:grid-cols-[0.3fr_1fr] lg:gap-6 lg:min-w-full">
        <div className="space-y-5 mb-10">
          <div className="flex flex-col sm:items-center">
            <div className="aspect-4/5 sm:w-[70%] md:w-[50%] lg:w-full">
              <img
                src={`https://image.tmdb.org/t/p/w500//${movie?.poster_path}}.jpg`}
                alt="Movie Image"
                className="h-full w-full object-cover lg:rounded"
              />
            </div>
          </div>
          {/**side details */}
          <SideDetails movie={movie} keywords={keywords} />
        </div>
        <div className="min-w-0 mr-5">
          {/*Overview */}
          <OverView movie={movie} crew_castData={crew_castData} />
          {/**Casts */}
          <Casts crew_castData={crew_castData} />
          <div className="border border-slate-800/20 mt-12"></div>
          <div className="text-white text-2xl font-bold space-y-6 mt-13 mb-10 group/see-more relative">
            <div className="flex items-center">
              <div className="grow">More Movies</div>
              <div className="text-white/50 cursor-pointer flex gap-1 items-center relative z-1 transition-all duration-300 ease-in-out opacity-0 -translate-x-10 group-hover/see-more:opacity-100 group-hover/see-more:translate-0">
                <Link to={"/see-more?category=popular"} className="flex gap-1">
                  <div className="text-sm font-semibold">SEE MORE</div>
                  <ArrowRight size={17} strokeWidth={2} />
                </Link>
              </div>
            </div>
            {/**More Movies */}
            <MoreMovies moreMovies={moreMovies} setSliderRef={setSliderRef}/>
            <div className={`absolute flex -right-6 top-10 bottom-0 items-center`}>
              <button
                className={`bg-black/70 text-white p-5 rounded-full focus:outline-none hover:bg-black/90`}
              >
                <ChevronRight size={22} />
              </button>
            </div>
            <div className={`absolute flex top-0 bottom-0 -left-6 items-center `}>
              <button
                className={`bg-black/70 text-white p-5 rounded-full focus:outline-none hover:bg-black/90`}
                onClick={() => {handleLeftButtonClick(sliderRef)}}
              >
                <ChevronLeft size={22} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
