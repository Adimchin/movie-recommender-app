import { MoveRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

function MoviesCarousel({movies}: any){

    const [sliderRef, slider] = useKeenSlider({
    slides: {
      perView: 3,
      spacing: 15,
    },
    drag: true,
    loop: true
  });

  
  return (
    movies && (<div className="relative group/slide-btn">
      {/*loop movies*/}
      <div 
      className="keen-slider md:overflow-scroll" 
      ref={sliderRef}>
        {movies
          ?.filter((movie: any, index: number) => {
            if (index > 7) return;
            return true;
          })
          .map((movie: any) => {
            return (
              <div
                className="w-45 h-60 shrink-0 group sm:w-55 sm:h-70 md:w-65 md:h-80 keen-slider__slide"
                key={movie.id}
                onClick={() => {
                  window.location.href = `/movie-details?movieId=${movie.id}`;
                }}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500//${movie.poster_path}.jpg`}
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
          className={`hidden bg-black/70 text-white p-5 rounded-full group-hover/slide-btn:block focus:outline-none hover:bg-black/90`}
          onClick={() => {
            if (slider.current && typeof slider.current.next === 'function') {
              try {
                slider.current.next();
              } catch (e) {
                console.error('Slider navigation error:', e);
              }
            }
          }}
        >
          <ChevronRight size={22} />
        </button>
      </div>
      <div className={`absolute flex top-0 bottom-0 -left-6 items-center`}>
        <button
          className={`hidden bg-black/70 text-white p-5 rounded-full focus:outline-none hover:bg-black/90 group-hover/slide-btn:block`}
          onClick={() => {
            if (slider.current && typeof slider.current.prev === 'function') {
              try {
                slider.current.prev();
              } catch (e) {
                console.error('Slider navigation error:', e);
              }
            }
          }}
        >
          <ChevronLeft size={22} />
        </button>
      </div>
    </div>
    )
  );
  
}

export default MoviesCarousel;