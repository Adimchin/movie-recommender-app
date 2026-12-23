// Loading placeholders that mirror the shape of the real content, so the
// page does not jump around when data arrives. Each skeleton matches the
// size of what it stands in for (hero, poster card, grid cell, cast circle).

export function HeroSkeleton() {
  return (
    <section className="h-screen bg-slate-950 flex flex-col justify-end p-7 pb-10" aria-busy="true">
      <span className="sr-only">Loading movies…</span>
      <div className="space-y-5 animate-pulse">
        <div className="h-14 w-2/3 max-w-xl rounded bg-slate-800" />
        <div className="h-4 w-64 rounded bg-slate-800" />
        <div className="h-4 w-full max-w-137.5 rounded bg-slate-800" />
        <div className="h-4 w-3/4 max-w-100 rounded bg-slate-800" />
        <div className="flex gap-3 pt-6">
          <div className="h-11 w-28 rounded bg-slate-800" />
          <div className="h-11 w-36 rounded bg-slate-800" />
        </div>
      </div>
    </section>
  );
}

export function CarouselSkeleton() {
  return (
    <div className="flex gap-4 mt-5 overflow-hidden" aria-busy="true">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="w-45 h-60 shrink-0 rounded bg-slate-800 animate-pulse sm:w-55 sm:h-70 md:w-65 md:h-80"
        />
      ))}
    </div>
  );
}

export function GridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <>
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="aspect-2/3 rounded-md bg-slate-800 animate-pulse"
          aria-busy="true"
        />
      ))}
    </>
  );
}

export function DetailsSkeleton() {
  return (
    <div className="bg-slate-950 min-h-screen" aria-busy="true">
      <span className="sr-only">Loading movie details…</span>
      <div className="h-screen flex flex-col justify-end p-8 animate-pulse">
        <div className="flex gap-5">
          <div className="h-8 w-40 rounded bg-slate-800" />
          <div className="h-8 w-24 rounded bg-slate-800" />
        </div>
        <div className="mt-6 h-14 w-2/3 max-w-xl rounded bg-slate-800" />
        <div className="mt-5 h-4 w-48 rounded bg-slate-800" />
        <div className="mt-8 flex gap-3">
          <div className="h-12 w-40 rounded bg-slate-800" />
          <div className="h-12 w-36 rounded bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export function CastSkeleton() {
  return (
    <div className="flex gap-5 py-5 overflow-hidden" aria-busy="true">
      <span className="sr-only">Loading cast…</span>
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="space-y-4 animate-pulse">
          <div className="w-35 h-35 rounded-full bg-slate-800 sm:w-40 sm:h-40" />
          <div className="h-4 w-24 mx-auto rounded bg-slate-800" />
          <div className="h-3 w-16 mx-auto rounded bg-slate-800" />
        </div>
      ))}
    </div>
  );
}
