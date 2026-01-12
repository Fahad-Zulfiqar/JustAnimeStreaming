import type { Anime } from "./Anime";

export interface AnimeInfo {
  info: AnimeDetails;
  moreInfo: AnimeMoreInfo;
}

export interface AnimeDetails {
  id: string;
  name: string;
  poster: string;
  description: string;
  stats: {
    rating: string;
    quality: string;
    episodes: {
      sub: number;
      dub: number;
    };
    type: string;
    duration: string;
  };

  relatedAnimes: Anime[];
}

export interface AnimeMoreInfo {
  japanese: string;
  synonyms: string;
  aired: string;
  premiered: string;
  duration: string;
  status: string;
  malscore: string;
  genres: [];
  studios: string;
  producers: string[];
}
