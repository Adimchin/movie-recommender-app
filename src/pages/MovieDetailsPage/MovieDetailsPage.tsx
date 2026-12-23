import { useEffect, useState } from "react";
import { fetchMovieDetails, type MovieDetails as MovieDetailsType } from "../../service/tmdb";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import HeroSection from "./HeroSection";
import MovieDetails from "./MovieDetails/MovieDetails";
import { useSearchParams } from "react-router";

function MovieDetailsPage() {
  const [movie, setMovie] = useState<MovieDetailsType | null>(null);

  const [searchParam] = useSearchParams();

  const movieId = searchParam.get("movieId");

  useEffect(() => {
    const getMovieData = async () => {
      try {
        const res = await fetchMovieDetails(movieId);
        setMovie(res);
      } catch (err) {
        console.error("Failed to fetch movie details", err);
      }
    };

    getMovieData();
  }, [movieId]);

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
