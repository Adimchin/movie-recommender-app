import { useNavigate } from "react-router";

export function useToPath(){
  const navigate = useNavigate();
  return (id: number) => {navigate(`/movie-details?movieId=${id}`)};
};