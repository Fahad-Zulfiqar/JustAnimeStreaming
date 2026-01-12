import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { POPULAR } from "../contants";

const usePopularAnimes = () => {
  const apiClient = new ApiClient<Anime>(POPULAR);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["most-popular-animes"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default usePopularAnimes;
