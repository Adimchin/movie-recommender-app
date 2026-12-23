import { tmdbApi } from "../api/tmdbApi";

// Types for TMDB responses live here, next to the functions that return
// them, so components import both the fetch and its shape from one place.
export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  genre_ids: number[];
  vote_average: number;
};

export type TvSeries = {
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  genre_ids: number[];
  vote_average: number;
};

export type PagedResponse<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type Genre = {
  id: number;
  name: string;
};

export type MovieDetails = Omit<Movie, "genre_ids"> & {
  genres: Genre[];
  tagline: string;
  status: string;
  original_language: string;
  budget: number;
  revenue: number;
  runtime: number;
};

export type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

export type CrewMember = {
  id: number;
  name: string;
  department: string;
  job: string;
};

export type Credits = {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
};

export type Keyword = {
  id: number;
  name: string;
};

export type KeywordsResponse = {
  id: number;
  keywords: Keyword[];
};

// TMDB image paths already include the file extension (e.g. "/abc.jpg"),
// so build image URLs through here instead of appending ".jpg" by hand.
export const tmdbImageUrl = (
  path: string | null | undefined,
  size: "w185" | "w500" | "original" = "w500",
) => (path ? `https://image.tmdb.org/t/p/${size}${path}` : undefined);

const getHeaders = () => {
  const token = import.meta.env.VITE_TMDB_TOKEN as string | undefined;
  if (!token) {
    console.error(
      "VITE_TMDB_TOKEN is not set. Copy .env.example to .env.local and add your TMDB read access token.",
    );
  }
  return {
    accept: "application/json",
    Authorization: `Bearer ${token ?? ""}`,
  };
};

export const fetchPopularMovies = async (pageNum: number) => {
  const response = await tmdbApi.get<PagedResponse<Movie>>(
    `/discover/movie?include_adult=false&include_video=true&language=en-US&page=${pageNum}&sort_by=popularity.desc`,
    { headers: getHeaders() },
  );
  return response.data;
};

export const fetchPopularTvSeries = async () => {
  const response = await tmdbApi.get<PagedResponse<TvSeries>>(
    "/tv/top_rated?page=3",
    { headers: getHeaders() },
  );
  return response.data;
};

export const fetchActionMovies = async () => {
  // Genre 28 is Action on TMDB (18 is Drama).
  const response = await tmdbApi.get<PagedResponse<Movie>>(
    "/discover/movie?include_adult=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=28",
    { headers: getHeaders() },
  );
  return response.data;
};

export const fetchMovieDetails = async (movieId: string | null) => {
  if (!movieId) throw new Error("Movie ID is required");

  const response = await tmdbApi.get<MovieDetails>(`/movie/${movieId}`, {
    headers: getHeaders(),
  });
  return response.data;
};

export const fetchMovieGenres = async () => {
  const response = await tmdbApi.get<{ genres: Genre[] }>(
    "/genre/movie/list",
    { headers: getHeaders() },
  );
  return response.data;
};

export const fetchMoviesByCategory = async (categoryUrl: string) => {
  const response = await tmdbApi.get<PagedResponse<Movie | TvSeries>>(
    categoryUrl,
    { headers: getHeaders() },
  );
  return response.data;
};

export const fetchKeywords = async (movieId: number) => {
  const res = await tmdbApi.get<KeywordsResponse>(
    `/movie/${movieId}/keywords`,
    { headers: getHeaders() },
  );
  return res.data;
};

export const fetchMovieCrew_CastData = async (movieId: number) => {
  const res = await tmdbApi.get<Credits>(`/movie/${movieId}/credits`, {
    headers: getHeaders(),
  });
  return res.data;
};

export const fetchSearchMovies = async (searchQuery: string, pageNum: number) => {
  const response = await tmdbApi.get<PagedResponse<Movie>>(
    `/search/movie?include_adult=false&language=en-US&page=${pageNum}&query=${encodeURIComponent(
      searchQuery,
    )}`,
    { headers: getHeaders() },
  );
  return response.data;
};
