export interface Anime {
  id: string;
  name: string;
  poster: string;
  episodes: {
    sub: number; // cc
    dub: number; // mic
  };
  type: string;
}
