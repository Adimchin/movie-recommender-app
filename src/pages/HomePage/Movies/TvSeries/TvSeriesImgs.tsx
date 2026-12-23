import MoviesCarousel from "../../../../components/MoviesCarousel";
import type { PagedResponse, TvSeries } from "../../../../service/tmdb";

type TvSeriesImgsProp = {
  topRatedTvSeries: PagedResponse<TvSeries> | null;
};

export function TvSeriesImgs({ topRatedTvSeries }: TvSeriesImgsProp) {
  const topRatedFiltered = topRatedTvSeries?.results.filter(
    (_series, index) => index < 6,
  );

  return <MoviesCarousel movies={topRatedFiltered} />;
}

export default TvSeriesImgs;
