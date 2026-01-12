import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { Top10Anime } from "../entities/Top10Anime";
import { HOME } from "../contants";

const useTop10Anime = () => {
  const apiClient = new ApiClient<Top10Anime>(HOME);
  return useQuery<
    {
      data: {
        top10Animes: {
          today: Top10Anime[];
          week: Top10Anime[];
          month: Top10Anime[];
        };
      };
    },
    Error
  >({
    queryKey: ["top-10-animes"],
    queryFn: () => apiClient.getTop10Anime(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useTop10Anime;
