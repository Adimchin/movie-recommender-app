import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import {
  fetchPopularMovies,
  fetchPopularTvSeries,
  fetchActionMovies,
  type Movie,
  type PagedResponse,
  type TvSeries,
} from "./service/tmdb";
import HomePage from "./pages/HomePage/HomePage";
import PopularMovies from "./pages/HomePage/Movies/Popular movies/PopularMovies";
import TvSeriesPage from "./pages/HomePage/Movies/TvSeries/TvSeries";
import ActionMovies from "./pages/HomePage/Movies/ActionMovies/ActionMovies";
import MovieDetailsPage from "./pages/MovieDetailsPage/MovieDetailsPage";
import SeeMorePage from "./pages/SeeMorePage/SeeMorePage";
import SearchPage from "./pages/SearchPage/SearchPage";
// Auth is hidden for now: SignUpLoginPage and AuthContext stay in the
// codebase, but nothing links to or renders them. Re-add the
// /signup-login route and the header buttons when auth is finished.

function App() {
  const [popularMovies, setPopularMovies] =
    useState<PagedResponse<Movie> | null>(null);
  const [topRatedTvSeries, setTopRatedTvSeries] =
    useState<PagedResponse<TvSeries> | null>(null);
  const [actionMovies, setActionMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [popular, topRatedTv, action] = await Promise.all([
          fetchPopularMovies(1),
          fetchPopularTvSeries(),
          fetchActionMovies(),
        ]);

        setPopularMovies(popular);
        setTopRatedTvSeries(topRatedTv);
        setActionMovies(action.results);
      } catch (err) {
        console.error("Failed to fetch data", err);
        setLoadError("Could not load movies. Check your connection and refresh.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <HomePage
            popularMovies={popularMovies}
            topRatedTvSeries={topRatedTvSeries}
            actionMovies={actionMovies}
            isLoading={isLoading}
            loadError={loadError}
          />
        }
      />
      <Route
        path="/popular-movies"
        element={<PopularMovies popularMovies={popularMovies} isLoading={isLoading} />}
      />
      <Route
        path="/tv-series"
        element={<TvSeriesPage topRatedTvSeries={topRatedTvSeries} isLoading={isLoading} />}
      />
      <Route
        path="/action-movies"
        element={<ActionMovies actionMovies={actionMovies} isLoading={isLoading} />}
      />
      <Route path="/movie-details" element={<MovieDetailsPage />} />
      <Route path="/see-more" element={<SeeMorePage />} />
      <Route path="/search" element={<SearchPage />} />
    </Routes>
  );
}

export default App;
