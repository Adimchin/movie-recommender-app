import { MoveRight } from "lucide-react";
import { useToPath } from "../../custom-hooks/navigations";
import { tmdbImageUrl, type Movie } from "../../service/tmdb";
/**
 * Strictly presentational component - renders movie grid
 * No conditional rendering, no state, pure UI only
 */
function SearchMovieGrid({ movies }: { movies: Movie[] }) {
  const handleMovieClick = useToPath();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {movies.map((movie) => (
        <div
          key={movie.id}
          className="aspect-2/3 relative group/see-more cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105"
          onClick={() => handleMovieClick(movie.id)}
        >
          <img
            src={
              tmdbImageUrl(movie.poster_path) ??
              "https://via.placeholder.com/300x450?text=No+Image"
            }
            alt={movie.title || "Movie"}
            className="w-full h-full aspect-4/3 object-cover rounded-md"
          />
          <div className="absolute inset-0 items-end transition-all duration-400 ease-in-out bg-linear-to-b from-60% from-black/20 to-80% to-black/80 flex opacity-0 group-hover/see-more:opacity-100 rounded-md">
            <div className="flex items-center gap-3 pb-5 pl-5 cursor-pointer">
              <div className="text-white text-sm font-semibold">Details</div>
              <div className="text-white">
                <MoveRight size={15} strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SearchMovieGrid;
