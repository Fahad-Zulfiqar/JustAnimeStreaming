import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { HOME } from "../contants";

const useMostPopularAnimes = () => {
  const apiClient = new ApiClient<Anime>(HOME);
  return useQuery<
    {
      data: { mostPopularAnimes: Anime[] };
    },
    Error
  >({
    queryKey: ["MostPopularAnimes"],
    queryFn: () => apiClient.getMostPopularAnimes(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useMostPopularAnimes;
