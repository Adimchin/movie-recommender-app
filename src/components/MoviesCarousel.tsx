import { useEffect } from "react";
import { MoveRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useNavigate } from "react-router";
import { tmdbImageUrl, type Movie, type TvSeries } from "../service/tmdb";

type MoviesCarouselProp = {
  movies?: (Movie | TvSeries)[];
};

function MoviesCarousel({ movies }: MoviesCarouselProp) {
  const navigate = useNavigate();

    const [sliderRef, slider] = useKeenSlider({
    slides: {
      perView: 'auto',
      spacing: 15,
    },
  });

  //always update keen slider when slides exist
  useEffect(() => {
  slider.current?.update();
}, [movies , slider]);

  
  return (
   <div className="relative group/slide-btn mt-5">
      {/*loop movies*/}
      <div 
      className="keen-slider overflow-visible" 
      ref={sliderRef}>
        {movies
          ?.filter((_movie, index) => index <= 7)
          .map((movie) => {
            return (
              <div
                className="keen-slider__slide w-45! h-60! shrink-0! group sm:w-55! sm:h-70! md:w-65! md:h-80!"
                key={movie.id}
                onClick={() => {
                  navigate(`/movie-details?movieId=${movie.id}`);
                }}
              >
                <img
                  src={tmdbImageUrl(movie.poster_path)}
                  alt=""
                  className="rounded  w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-b from-60% from-black/20 to-80% to-black/80 items-end transition-all duration-500 ease-in-out flex opacity-0 group-hover:opacity-100">
                  <div className="flex items-center gap-3 pb-5 pl-5 cursor-pointer">
                    <div className="text-white text-sm font-semibold">
                      See More
                    </div>
                    <div className="text-white">
                      <MoveRight size={15} strokeWidth={2} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
      <div className={`absolute flex -right-6 top-0 bottom-0 items-center`}>
        <button
          className={`hidden bg-black/70 text-white p-5 rounded-full lg:group-hover/slide-btn:block focus:outline-none hover:bg-black/90`}
          onClick={() => {
  if (!slider.current || !slider.current.track?.details) return;
  slider.current.next();
}}
        >
          <ChevronRight size={22} />
        </button>
      </div>
      <div className={`absolute flex top-0 bottom-0 -left-6 items-center z-50`}>
        <button
          className={`hidden bg-black/70 text-white p-5 rounded-full focus:outline-none hover:bg-black/90 lg:group-hover/slide-btn:block`}
          onClick={() => {
            if (!slider.current) return;
            slider.current.prev();
        }
      }
        >
          <ChevronLeft size={22} />
        </button>
      </div>
    </div>
    )
  
}

export default MoviesCarousel;