import { MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import {
  fetchMoviesByCategory,
  tmdbImageUrl,
  type Movie,
  type PagedResponse,
  type TvSeries,
} from "../../service/tmdb";
import { useToPath } from "../../custom-hooks/navigations";

type SeeMoreMoviesProp = {
  category: string | null;
  catergoryObj: Record<string , string[]>
};


function SeeMoreMovies({ category, catergoryObj }: SeeMoreMoviesProp) {
  const [seeMoreMovies, setSeeMoreMovies] =
    useState<PagedResponse<Movie | TvSeries> | null>(null);
  const handleNavigation = useToPath();

  useEffect(() => {
    const fetchCategoryMovies = async () => {
      if (category && catergoryObj[category]) {
        try {
          const res = await fetchMoviesByCategory(catergoryObj[category][0]);
          setSeeMoreMovies(res);
        } catch (err) {
          console.error("Failed to fetch category movies", err);
        }
      }
    };

    fetchCategoryMovies();
  }, [category, catergoryObj]);

  return seeMoreMovies?.results.map((seeMoreMovie) => {
    return (
      <div 
      className="aspect-2/3 relative group/see-more cursor-pointer"
      key={seeMoreMovie.id}
      onClick={() => {
        handleNavigation(seeMoreMovie.id);
      }}
      >
        <img
          src={tmdbImageUrl(seeMoreMovie.poster_path)}
          className="w-full h-full aspect-4/3 object-cover rounded-md"
        />
        <div className="absolute inset-0 items-end transition-all duration-400 ease-in-out bg-linear-to-b from-60% from-black/20 to-80% to-black/80 flex opacity-0 group-hover/see-more:opacity-100 ">
          <div className="flex items-center gap-3 pb-5 pl-5 cursor-pointer">
            <div className="text-white text-sm font-semibold">See More</div>
            <div className="text-white">
              <MoveRight size={15} strokeWidth={2} />
            </div>
          </div>
        </div>
      </div>
    );
  });
}

export default SeeMoreMovies;
