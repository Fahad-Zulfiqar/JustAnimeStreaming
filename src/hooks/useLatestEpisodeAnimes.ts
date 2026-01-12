import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { HOME } from "../contants";

const useLatestEpisodeAnime = () => {
  const apiClient = new ApiClient<Anime>(HOME);
  return useQuery<
    {
      data: { latestEpisodeAnimes: Anime[] };
    },
    Error
  >({
    queryKey: ["latestEpisodeAnimes"],
    queryFn: () => apiClient.getLatestEpisodeAnimes(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useLatestEpisodeAnime;
