import MoviesCarousel from "../../../../components/MoviesCarousel";

type PopularMoviesImgs = {
  popular_TvSeries: any;
};

function PopularMoviesImgs({
  popular_TvSeries,
}: PopularMoviesImgs) {
  const mainPopular_TvSeries = popular_TvSeries?.results.filter(
    (popular_TvSeriesItem, index: number) => {
      if (index === 6) return false;
      if (index <= 7) return true;
    },
  );

  return (
    <MoviesCarousel movies={mainPopular_TvSeries}/>
  );
}

export default PopularMoviesImgs;
