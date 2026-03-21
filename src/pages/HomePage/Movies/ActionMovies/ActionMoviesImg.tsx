import { MoveRight } from "lucide-react";
import MoviesCarousel from "../../../../components/MoviesCarousel";

type ActionMoviesImgs = {
  actionMovies: [];
};

function ActionMoviesImgs({
  actionMovies,
}: ActionMoviesImgs) {
  
  const mainActionMovies = actionMovies?.filter((actionMovie:any , index: number) => {
    if(index === 6) return false;
    if(index <= 7) return true;
  });


  return (
  <MoviesCarousel movies={mainActionMovies}/>  
  );
}

export default ActionMoviesImgs;
