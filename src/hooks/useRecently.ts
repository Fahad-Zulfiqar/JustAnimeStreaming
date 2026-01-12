import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { RECENTLY } from "../contants";

const useRecentlyAddedAnimes = () => {
  const apiClient = new ApiClient<Anime>(RECENTLY);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["recently-added-animes"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useRecentlyAddedAnimes;
