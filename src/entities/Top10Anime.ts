export interface Top10Anime {
  id: string;
  rank: number;
  name: string;
  poster: string;
  episodes: {
    sub: number;
    dub: number;
  };
}
