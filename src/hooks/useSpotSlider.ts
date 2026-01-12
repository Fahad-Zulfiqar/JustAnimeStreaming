import { useQuery } from "@tanstack/react-query";
import ApiClient from "../services/api-client";
import type { SpotLightAnimes } from "../entities/SpotLightAnimes";
import { HOME } from "../contants";

const useSpotSlider = () => {
  const apiClient = new ApiClient<SpotLightAnimes>(HOME);
  return useQuery<
    {
      data: { spotlightAnimes: SpotLightAnimes[] };
    },
    Error
  >({
    queryKey: ["spotlightanimes"],
    queryFn: () => apiClient.getSpotLightAnimes(),
    staleTime: 10 * 60 * 1000,
  });
};

export default useSpotSlider;
