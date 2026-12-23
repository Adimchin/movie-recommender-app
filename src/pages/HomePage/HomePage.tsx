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
};

function HomePage({ popularMovies, topRatedTvSeries, actionMovies }: HomePageProp) {
  return (
    <div className="bg-gray-950">
      {/*Header*/}
      <Header />

      {/*Hero Section*/}
      <HeroSecion
        popularMovies={popularMovies}
      />

      {/*Popular Movies*/}
      <PopularMovies popularMovies={popularMovies} />

      {/*Tv series*/}
      <TvSeries topRatedTvSeries={topRatedTvSeries} />

      {/*Action Movies*/}
      <ActionMovies actionMovies={actionMovies} />

      <Footer />
    </div>
  );
}

export default HomePage;
