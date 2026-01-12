import axios, { type AxiosRequestConfig } from "axios";
import { baseURL } from "../contants";
import type { AnimeDetails, AnimeMoreInfo } from "../entities/AnimeInfo";

// export interface FetchResponse<T> {
//   spotlightAnimes: T[];
// }

const axiosInstance = axios.create({
  baseURL,
});

class ApiClient<T> {
  constructor(public endpoint: string) {}
  getAll = (config: AxiosRequestConfig) => {
    return axiosInstance
      .get<{
        data: { animes: T[] };
      }>(this.endpoint, config)
      .then((res) => res.data);
  };

  getSpotLightAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          spotlightAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };
  getLatestEpisodeAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          latestEpisodeAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };
  getLatestCompletedAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          latestCompletedAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };
  getTopUpcomingAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          topUpcomingAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };
  getMostFavoriteAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          mostFavoriteAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };
  getMostPopularAnimes = () => {
    return axiosInstance
      .get<{
        data: {
          mostPopularAnimes: T[];
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };

  getTop10Anime = () => {
    return axiosInstance
      .get<{
        data: {
          top10Animes: {
            today: T[];
            week: T[];
            month: T[];
          };
        };
      }>(this.endpoint)
      .then((res) => res.data);
  };

  getAnimeInfo = (id: string) => {
    return axiosInstance
      .get<{
        data: {
          anime: {
            info: AnimeDetails; // Use AnimeDetails for info
            moreInfo: AnimeMoreInfo;
          };
        };
      }>(this.endpoint + "/" + id)
      .then((res) => res.data);
  };
  getAnimeSeason = (id: string) => {
    return axiosInstance
      .get<{
        data: {
          seasons: T[];
        };
      }>(this.endpoint + "/" + id)
      .then((res) => res.data);
  };
  getAnimeEpisode = (id: string) => {
    return axiosInstance
      .get<{
        data: { episodes: T[] };
      }>(this.endpoint + "/" + id + "/episodes")
      .then((res) => res.data);
  };
}

export default ApiClient;
