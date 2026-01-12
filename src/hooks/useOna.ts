import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { ONA } from "../contants";

const useOna = () => {
  const apiClient = new ApiClient<Anime>(ONA);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["anime-ona"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useOna;
