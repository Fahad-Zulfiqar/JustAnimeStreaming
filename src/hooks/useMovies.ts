import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { Movies } from "../contants";

const useMovies = () => {
  const apiClient = new ApiClient<Anime>(Movies);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["anime-movies"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useMovies;
