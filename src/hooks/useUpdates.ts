import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { UPDATES } from "../contants";

const useUpdatedAnimes = () => {
  const apiClient = new ApiClient<Anime>(UPDATES);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["recently-updated-animes"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useUpdatedAnimes;
