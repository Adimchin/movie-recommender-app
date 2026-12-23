import { Info, Play } from "lucide-react";
import { Link } from "react-router";
import { tmdbImageUrl, type Movie, type PagedResponse } from "../../service/tmdb";
import { HeroSkeleton } from "../../components/Skeletons";

type HeroSectionProp = {
  popularMovies: PagedResponse<Movie> | null;
  isLoading: boolean;
};

function HeroSecion({ popularMovies, isLoading }: HeroSectionProp) {
  const heroSectionDetails = popularMovies?.results[0];

  if (isLoading) return <HeroSkeleton />;

  return (
    heroSectionDetails && (
      <section
        className={`space-y-3 bg-cover h-screen bg-center bg-no-repeat`}
        style={{
          backgroundImage: `url(${tmdbImageUrl(heroSectionDetails.backdrop_path, "original")})`,
        }}
      >
        <div className="bg-gray-900/60 p-7 h-full pb-10 pt-18 inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-end">
          <div className="text-white font-bold text-5xl mt-12 sm:text-7xl">
            {heroSectionDetails.title}
          </div>
          <div className="font-semibold mt-6 text-white/80 flex items-center gap-3.5 text-sm ">
            <div className="text-green-400">98% Match</div>
            <div>{heroSectionDetails.release_date}</div>
            <div className="border-[0.1px] border-white/50 px-2">
              4K Ultra HD
            </div>
            <div>2h 45M</div>
          </div>
          <div className="font-semibold text-[15px] text-white/90 mt-5 line-clamp-3 max-w-137.5 sm:text-[16px]">
            {heroSectionDetails.overview}
          </div>
          <div className="mt-14 flex items-center gap-3">
            <button className="text-black bg-white px-7 py-2 flex items-center gap-2 rounded cursor-pointer hover:bg-white/70">
              <Play size={17} strokeWidth={2} />
              <span className="font-semibold">Play</span>
            </button>
            <Link to={`/movie-details?movieId=${heroSectionDetails.id}`}>
              <button className="bg-gray-800 text-white font-semibold px-6 py-2 rounded flex items-center gap-2 cursor-pointer hover:bg-gray-700">
                <Info size={18} strokeWidth={2} />
                <span>More Info</span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    )
  );
}

export default HeroSecion;
