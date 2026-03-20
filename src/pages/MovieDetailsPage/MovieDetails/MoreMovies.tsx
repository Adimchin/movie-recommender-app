import { MoveRight } from "lucide-react";
import { useEffect, useRef } from "react";

function MoreMovies({moreMovies , setSliderRef}: any) {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if(!sliderRef.current) return;
    const sliderElem = sliderRef.current;
    setSliderRef(sliderElem);
    console.log(sliderElem);
  } , [setSliderRef])

  return (
    <div
      className="overflow-scroll"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
      ref={sliderRef}
    >
      {/*loop movies*/}
      <div className="flex gap-3">
        {moreMovies?.filter((movie: any , index: number) => {
          if(index > 7) return;
          return true;
        })
          .map((movie: any) => {
          return(
            <div 
            className="w-45 h-60 shrink-0 group relative sm:w-55 sm:h-70 md:w-65 md:h-80"
            key={crypto.randomUUID()}
            onClick={() => {window.location.href = `/movie-details?movieId=${movie.id}`}}
            >
          <img
            src={`https://image.tmdb.org/t/p/w500//${movie.poster_path}.jpg`}
            alt=""
            className="rounded  w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-60% from-black/20 to-80% to-black/80 items-end transition-all duration-500 ease-in-out flex opacity-0 group-hover:opacity-100">
            <div className="flex items-center gap-3 pb-5 pl-5 cursor-pointer">
              <div className="text-white text-sm font-semibold">See More</div>
              <div className="text-white">
                <MoveRight size={15} strokeWidth={2} />
              </div>
            </div>
          </div>
        </div>
          )
        })}
      </div>
    </div>
  );
}

export default MoreMovies;
