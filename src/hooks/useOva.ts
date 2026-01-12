import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { OVA } from "../contants";

const useOva = () => {
  const apiClient = new ApiClient<Anime>(OVA);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["anime-ova"],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useOva;
