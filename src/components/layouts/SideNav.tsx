import { Link } from "react-router-dom";
import useTop10Anime from "../../hooks/useTop10Anime";
import { useState } from "react";
// import useAnimeEpisodeNumber from "../../hooks/useAnimeEpisodeNumber";

const SideNav = () => {
  const { data } = useTop10Anime();
  const [animeId, setAnimeId] = useState<string>();
  // const { data: animeEpisode } = useAnimeEpisodeNumber(animeId!);
  return (
    <section className="">
      <div className="">
        <div className="flex justify-between items-center sm:w-full">
          <h2 className="text-xl font-bold">Treading</h2>
          <div>
            <button>Today</button>
            <button className="mx-2">Week</button>
            <button>Month</button>
          </div>
        </div>
      </div>

      <div className="mt-2">
        <ul className="sm flex overflow-x-auto md:block">
          {data?.data.top10Animes.today.map((TopAnime, index) => (
            <li
              className="flex items-center py-2 gap-2 min-w-[16rem] cursor-pointer"
              key={index}
            >
              <div
                className="w-[10rem] h-full md:w-[60px] md:h-[75px]"
                onMouseEnter={() => setAnimeId(TopAnime.id)}
              >
                <Link to={`/watch/${animeId}`}>
                  <img
                    src={TopAnime.poster}
                    className=" w-full h-full rounded-md"
                    alt="abcd"
                  />
                </Link>
              </div>
              <div className="py-2">
                <h3 className=" text-md hidden md:block">{TopAnime.name}</h3>
                {/* <div className="fd-infor">
                  <span className="fdi-item">abcd</span>
                </div> */}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SideNav;
