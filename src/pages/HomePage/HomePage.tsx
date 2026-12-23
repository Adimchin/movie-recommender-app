import HeroSecion from "./HeroSection";
import PopularMovies from "./Movies/Popular movies/PopularMovies";
import TvSeries from "./Movies/TvSeries/TvSeries";
import ActionMovies from "./Movies/ActionMovies/ActionMovies";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

import type { Movie, PagedResponse, TvSeries as TvSeriesType } from "../../service/tmdb";

type HomePageProp = {
  popularMovies: PagedResponse<Movie> | null;
  topRatedTvSeries: PagedResponse<TvSeriesType> | null;
  actionMovies: Movie[];
  isLoading: boolean;
  loadError: string | null;
};

function HomePage({ popularMovies, topRatedTvSeries, actionMovies, isLoading, loadError }: HomePageProp) {
  return (
    <div className="bg-gray-950">
      {/*Header*/}
      <Header />

      {/*Hero Section*/}
      <HeroSecion popularMovies={popularMovies} isLoading={isLoading} />

      {loadError && !isLoading && (
        <div className="mx-5 mt-10 rounded border border-red-900 bg-red-950/50 px-5 py-4 text-red-200 md:mx-13">
          {loadError}
        </div>
      )}

      {/*Popular Movies*/}
      <PopularMovies popularMovies={popularMovies} isLoading={isLoading} />

      {/*Tv series*/}
      <TvSeries topRatedTvSeries={topRatedTvSeries} isLoading={isLoading} />

      {/*Action Movies*/}
      <ActionMovies actionMovies={actionMovies} isLoading={isLoading} />

      <Footer />
    </div>
  );
}

export default HomePage;
