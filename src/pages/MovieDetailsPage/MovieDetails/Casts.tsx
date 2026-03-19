import { UserRound } from "lucide-react";

function Casts({ crew_castData }: any) {
  
  return (
    <div className="text-white text-2xl font-bold space-y-6 mt-15">
      <div className="border-l-7 border-blue-900 pl-2">Casts</div>
      <div
        className="overflow-x-scroll overflow-y-visible py-5 flex gap-5"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {/*loop casts*/}
        {crew_castData?.cast
          .filter((cast: any, index: number) => {
            if (index >= 8 && index <= 9) return;
            return true;
          })
          .map((cast: any) => {
            return (
              <div className="space-y-5" key={crypto.randomUUID()}>
                <div className="w-35 h-35 flex items-center justify-center sm:w-40 sm:h-40">
                  {cast.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185//${cast.profile_path}.jpg`}
                      alt="cast"
                      className="w-full h-full object-cover object-center rounded-full border-slate-400/40 flex items-center justify-center"
                    />
                  ) : (
                    <UserRound size={120} strokeWidth={1} />
                  )}
                </div>
                <div className="font-semibold text-lg text-center">
                  <div>{cast.name}</div>
                  <div className="text-sm text-slate-500/50">
                    {cast.character}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default Casts;
