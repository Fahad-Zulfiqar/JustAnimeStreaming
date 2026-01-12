import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";

import type { AnimeSeasons } from "../entities/AnimeSeasons";

const useAnimeSeasons = (id: string) => {
  const apiClient = new ApiClient<AnimeSeasons>("anime");
  return useQuery<
    {
      data: { seasons: AnimeSeasons[] };
    },
    Error
  >({
    queryKey: ["AnimeSeasons", id],
    queryFn: () => apiClient.getAnimeSeason(id),
    staleTime: 2 * 24 * 60 * 60 * 1000,
  });
};

export default useAnimeSeasons;
