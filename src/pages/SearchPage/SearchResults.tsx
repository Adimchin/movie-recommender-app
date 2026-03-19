import { useEffect, useState } from "react";
import { searchMovies } from "../../service/tmdb";
import SearchMovieGrid from "./SearchMovieGrid";
import { AlertCircle, Loader } from "lucide-react";

type SearchResultsProps = {
  query: string;
};

function SearchResults({ query }: SearchResultsProps) {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset states when query changes
    setMovies([]);
    setError(null);

    // Don't fetch if query is empty
    if (!query.trim()) {
      setLoading(false);
      return;
    }

    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await searchMovies(query);
        setMovies(res.results || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch search results. Please try again."
        );
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="flex-1 mx-5 mb-10 sm:mx-8">
      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader size={40} className="text-blue-500 animate-spin" />
          <p className="text-gray-400 text-lg">Searching for "{query}"...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <AlertCircle size={40} className="text-red-500" />
          <p className="text-red-400 text-lg font-semibold">Error</p>
          <p className="text-gray-400 text-center max-w-md">{error}</p>
        </div>
      )}

      {/* No Results State */}
      {!loading && !error && query && movies.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="text-6xl">🎬</div>
          <p className="text-white text-xl font-semibold">
            No movies found for "{query}"
          </p>
          <p className="text-gray-400 text-center max-w-md">
            Try searching with different keywords or browse our categories
          </p>
        </div>
      )}

      {/* Results Grid */}
      {!loading && !error && movies.length > 0 && (
        <div>
          <div className="mb-6 text-gray-400">
            Found <span className="text-white font-semibold">{movies.length}</span>{" "}
            result{movies.length !== 1 ? "s" : ""}
          </div>
          <SearchMovieGrid movies={movies} />
        </div>
      )}

      {/* Empty Initial State */}
      {!loading && !error && !query && (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="text-6xl">🔍</div>
          <p className="text-white text-xl font-semibold">
            Start your search
          </p>
          <p className="text-gray-400 text-center max-w-md">
            Use the search box in the header to find your favorite movies
          </p>
        </div>
      )}
    </div>
  );
}

export default SearchResults;
