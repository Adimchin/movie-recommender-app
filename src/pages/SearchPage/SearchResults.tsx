import SearchMovieGrid from "./SearchMovieGrid";
import { GridSkeleton } from "../../components/Skeletons";
import {useState , useEffect} from "react";
import { fetchSearchMovies, type Movie } from "../../service/tmdb";

type SearchResultsProp = {
  searchQuery: string
}

function SearchResults({searchQuery}: SearchResultsProp) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setLoadError(null);
      try {
        const movies = await fetchSearchMovies(searchQuery, 1);
        setMovies(movies.results);
      } catch (err) {
        console.error("Failed to search movies", err);
        setMovies([]);
        setLoadError("Search failed. Check your connection and try again.");
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  } , [searchQuery]);

  return (
    <div className="flex-1 mx-5 mb-10 sm:mx-8">
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <GridSkeleton />
        </div>
      ) : loadError ? (
        <p className="text-red-300">{loadError}</p>
      ) : movies.length === 0 ? (
        <p className="text-gray-400">
          No movies found for "{searchQuery}". Try a different title.
        </p>
      ) : (
        <>
          <div className="mb-6 text-gray-400">
            Found <span className="text-white font-semibold">{movies.length}</span>{" "}
            result{movies.length !== 1 ? "s" : ""}
          </div>
          <SearchMovieGrid movies={movies} />
        </>
      )}
    </div>
  );
}

export default SearchResults;
