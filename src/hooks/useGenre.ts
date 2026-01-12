import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Anime } from "../entities/Anime";
import { GENRE } from "../contants";

const useGenre = (slug: string) => {
  const apiClient = new ApiClient<Anime>(`${GENRE}/${slug}`);
  return useQuery<
    {
      data: { animes: Anime[] };
    },
    Error
  >({
    queryKey: ["genres", slug],
    queryFn: () => apiClient.getAll(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useGenre;
