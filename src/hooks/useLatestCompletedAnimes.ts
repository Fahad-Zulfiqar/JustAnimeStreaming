import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { HOME } from "../contants";

const useLatestCompletedAnime = () => {
  const apiClient = new ApiClient<Anime>(HOME);
  return useQuery<
    {
      data: { latestCompletedAnimes: Anime[] };
    },
    Error
  >({
    queryKey: ["latestCompletedAnimes"],
    queryFn: () => apiClient.getLatestCompletedAnimes(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useLatestCompletedAnime;
