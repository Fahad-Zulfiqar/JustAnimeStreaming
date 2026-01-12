export interface SpotLightAnimes {
  rank: number;
  id: string;
  name: string;
  description: string;
  poster: string;
  episodes: {
    sub: number;
    dub: number;
  };
  type: string;
  otherInfo: [string, string, string, string];
}
