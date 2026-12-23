import type { Credits, MovieDetails } from "../../../service/tmdb";

type OverViewProp = {
  movie: MovieDetails | null;
  crew_castData: Credits | null;
};

function OverView({ movie, crew_castData }: OverViewProp) {
  return (
    <div className="space-y-4">
      <div className="text-white text-2xl font-bold border-l-7 border-blue-900 pl-2">
        Overview
      </div>
      <div className="text-slate-400 text-lg tracking-wide font-semibold italic ">
        {movie?.tagline ? `"${movie?.tagline}"` : ""}
      </div>
      <div className="text-lg text-slate-300 font-semibold mb-10">
        {movie?.overview}
      </div>
      <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
        {/*loop crew*/}
        {crew_castData?.crew
          .filter((_crew, index) => index <= 8)
          .map((crew) => {
            return (
              <div
                className="grow flex flex-col gap-1"
                key={`${crew.id}-${crew.job}`}
              >
                <span className="text-white font-semibold text-lg">
                  {crew.name}
                </span>
                <span className="text-slate-500 text-[16px]">
                  {crew.department}
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default OverView;
