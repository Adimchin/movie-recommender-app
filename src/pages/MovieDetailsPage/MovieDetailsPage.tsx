import { useEffect, useState } from "react";
import { fetchMovieDetails, type MovieDetails as MovieDetailsType } from "../../service/tmdb";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import HeroSection from "./HeroSection";
import MovieDetails from "./MovieDetails/MovieDetails";
import { useSearchParams } from "react-router";
import { DetailsSkeleton } from "../../components/Skeletons";

function MovieDetailsPage() {
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [searchParam] = useSearchParams();

  const movieId = searchParam.get("movieId");

  useEffect(() => {
    const getMovieData = async () => {
      setIsLoading(true);
      setLoadError(null);
      try {
        const res = await fetchMovieDetails(movieId);
        setMovie(res);
      } catch (err) {
        console.error("Failed to fetch movie details", err);
        setLoadError("Could not load this movie. It may not exist, or the connection failed.");
      } finally {
        setIsLoading(false);
      }
    };

    getMovieData();
  }, [movieId]);

  if (isLoading) {
    return (
      <div className="bg-slate-950">
        <Header />
        <DetailsSkeleton />
        <Footer />
      </div>
    );
  }

  if (loadError || !movie) {
    return (
      <div className="bg-slate-950 min-h-screen">
        <Header />
        <p className="px-8 pt-32 text-red-300">{loadError ?? "Movie not found."}</p>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-slate-950">
      {/*Header*/}
      <Header />

      {/*Hero Section*/}
      <HeroSection movie={movie} />

      {/*MovieDetails*/}
      <MovieDetails movie={movie} />

      {/*Footer*/}
      <Footer />
    </div>
  );
}

export default MovieDetailsPage;
