import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { HOME } from "../contants";

const useMostFavoriteAnimes = () => {
  const apiClient = new ApiClient<Anime>(HOME);
  return useQuery<
    {
      data: { mostFavoriteAnimes: Anime[] };
    },
    Error
  >({
    queryKey: ["MostFavoriteAnimes"],
    queryFn: () => apiClient.getMostFavoriteAnimes(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useMostFavoriteAnimes;
