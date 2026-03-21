import MoviesCarousel from "../../../../components/MoviesCarousel";

type TvSeriesImgsProp = {
  OnAir_TvSeries: any;
};

export function TvSeriesImgs({ OnAir_TvSeries }: TvSeriesImgsProp) {


  const OnAirFiltered =  OnAir_TvSeries?.results.filter((OnAir_TvSeriesItem: any , index:number) => index < 6)

return (
   <MoviesCarousel movies={OnAirFiltered}/>
  );
}

export default TvSeriesImgs;

