import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";

import type {
  AnimeInfo,
  AnimeDetails,
  AnimeMoreInfo,
} from "../entities/AnimeInfo";

const useAnimeInfo = (id: string) => {
  const apiClient = new ApiClient<AnimeInfo>("anime");
  return useQuery<
    {
      data: {
        anime: {
          info: AnimeDetails;
          moreInfo: AnimeMoreInfo;
        };
      };
    },
    Error
  >({
    queryKey: ["AnimeInfo", id],
    queryFn: () => apiClient.getAnimeInfo(id),
    staleTime: 2 * 24 * 60 * 60 * 1000,
  });
};

export default useAnimeInfo;
