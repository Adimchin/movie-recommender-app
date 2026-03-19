import SearchMovieGrid from "./SearchMovieGrid";
import {useState , useEffect} from "react";
import {fetchSearchMovies} from "../../service/tmdb";

type SearchResultsProp = {
  searchQuery: string
}

function SearchResults({searchQuery}: SearchResultsProp) {
  const [movies , setMovies] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      const movies =await fetchSearchMovies(searchQuery , 1);
      setMovies(movies.results);
    }
    fetchData();
  } , [searchQuery]);

  return (
    <div className="flex-1 mx-5 mb-10 sm:mx-8">
      <div className="mb-6 text-gray-400">
        Found <span className="text-white font-semibold">{movies.length}</span>{" "}
        result{movies.length !== 1 ? "s" : ""}
      </div>
      <SearchMovieGrid movies={movies} />
    </div>
  );
}

export default SearchResults;
