import { Link } from "react-router";
import { ArrowRight} from "lucide-react";
import { fetchKeywords } from "../../../service/tmdb";
import { fetchMovieCrew_CastData } from "../../../service/tmdb";
import {
  fetchPopularMovies,
  tmdbImageUrl,
  type Credits,
  type KeywordsResponse,
  type Movie,
  type MovieDetails as MovieDetailsType,
} from "../../../service/tmdb";
import { useEffect, useState } from "react";
import SideDetails from "./SideDetails";
import OverView from "./Overview";
import Casts from "./Casts";
import MoreMovies from "./MoreMovies";
import { CarouselSkeleton, CastSkeleton } from "../../../components/Skeletons";

type MovieDetailsProp = {
  movie: MovieDetailsType | null;
};

function MovieDetails({ movie }: MovieDetailsProp) {
  const [keywords, setKeywords] = useState<KeywordsResponse | null>(null);
  const [crew_castData, setCrew_castData] = useState<Credits | null>(null);
  const [moreMovies, setMoreMovies] = useState<Movie[]>([]);
  const [isLoadingExtras, setIsLoadingExtras] = useState(true);

  useEffect(() => {
    if (!movie) return;
    const fetchDatas = async () => {
      setIsLoadingExtras(true);
      try {
        const [keywords, crew_castData, moreMovies] = await Promise.all([
        fetchKeywords(movie?.id),
        fetchMovieCrew_CastData(movie?.id),
        fetchPopularMovies(2),
      ]);
        setKeywords(keywords);
        setCrew_castData(crew_castData);
        setMoreMovies(moreMovies?.results);
      } catch (err) {
        console.error("Failed to fetch movie extras", err);
      } finally {
        setIsLoadingExtras(false);
      }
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
                src={tmdbImageUrl(movie?.poster_path)}
                alt="Movie Image"
                className="h-full w-full object-cover lg:rounded"
              />
            </div>
          </div>
          {/**side details */}
          <SideDetails movie={movie} keywords={keywords} />
        </div>
        <div className="min-w-0">
          {/*Overview */}
          <OverView movie={movie} crew_castData={crew_castData} />
          {/**Casts */}
          {isLoadingExtras ? (
            <div className="text-white text-2xl font-bold space-y-6 mt-15">
              <div className="border-l-7 border-blue-900 pl-2">Casts</div>
              <CastSkeleton />
            </div>
          ) : (
            <Casts crew_castData={crew_castData} />
          )}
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
            {isLoadingExtras ? <CarouselSkeleton /> : <MoreMovies moreMovies={moreMovies} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;
