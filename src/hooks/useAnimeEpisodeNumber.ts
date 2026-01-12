import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";

import type { AnimeEpisodeNumber } from "../entities/AnimeEpisodeNumber";

const useAnimeEpisodeNumber = (id: string) => {
  const apiClient = new ApiClient<AnimeEpisodeNumber>("anime");
  return useQuery<
    {
      data: { episodes: AnimeEpisodeNumber[] };
    },
    Error
  >({
    queryKey: ["AnimeEpisodeNumber", id],
    queryFn: () => apiClient.getAnimeEpisode(id),
  });
};

export default useAnimeEpisodeNumber;
