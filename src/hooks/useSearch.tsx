import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { SEARCH } from "../contants";

const useSearch = (search: string) => {
  const apiClient = new ApiClient<Anime>(SEARCH);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["anime-search", search],
    queryFn: () => apiClient.getAll({ params: { q: search } }),
    staleTime: 10 * 60 * 1000,
  });
};

export default useSearch;
