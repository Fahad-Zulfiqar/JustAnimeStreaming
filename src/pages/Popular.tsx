// import axios from "axios";
import { Link, useLocation } from "react-router-dom";
import usePopularAnimes from "../hooks/usePopular";
import useAnimeInfo from "../hooks/useAnimeInfo";
// import useAnimeEpisodeNumber from "../hooks/useAnimeEpisodeNumber";
import Dropdown from "../components/Dropdown";
import { useState } from "react";

import { motion, LayoutGroup } from "framer-motion";
// import AnimeDetailCard from "../components/AnimeDetailCard";

const Popular = () => {
  const { data } = usePopularAnimes();
  const [animeId, setAnimeId] = useState<string>();
  const { data: animeInfo } = useAnimeInfo(animeId!);
  // const { data: animeEpisode } = useAnimeEpisodeNumber(animeId!);

  const location = useLocation();
  const pathId = location.pathname.split("/")[2];
  console.log(pathId);

  // console.log(data?.data.animes[0]);
  console.log(animeId);

  return (
    <div className="relative ">
      <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-5">
        {data?.data.animes?.map((anime) => (
          <>
            <LayoutGroup>
              <motion.div
                key={anime.id}
                className="relative rounded-xl  dark:bg-black "
              >
                <motion.div
                  className="rounded-xl overflow-hidden "
                  // onMouseEnter={() => setAnimeId(anime.id)}
                >
                  <Link to={`/watch/${anime.id}`}>
                    {/* <Link
                    to={`/detail/${anime.id}`}
                    // style={{ textDecoration: "none" }}
                  > */}
                    <motion.img
                      src={`${anime.poster}`}
                      alt={anime.name}
                      className="h-[18rem] w-full"
                    />
                  </Link>
                  {/* </Link> */}
                </motion.div>
                <motion.p className="mt-2">{anime.name.slice(0, 20)}</motion.p>
                <motion.div className="py-4 flex justify-between">
                  <motion.div>
                    <motion.span className=" text-xs text-[#E45F3A] bg-[#38211E] rounded  px-1   inline-block">
                      {anime.episodes.sub}
                    </motion.span>
                    <motion.span className="text-xs bg-[#153727] rounded text-[#36CB68] px-1  ml-2  inline-block">
                      {anime.episodes.dub}
                    </motion.span>
                  </motion.div>

                  <motion.p className="text-[12px]">{anime.type}</motion.p>
                </motion.div>
                <motion.div
                  className="absolute top-2 right-2 bg-[#B83C19] p-2 rounded-full shadow "
                  onClick={() => setAnimeId(anime.id)}
                >
                  <Dropdown
                    placement="bottom-start"
                    btnClassName="btn p-0 rounded-none border-0 shadow-none dropdown-toggle text-black"
                    button={
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          opacity="0.5"
                          d="M16 4.00195C18.175 4.01406 19.3529 4.11051 20.1213 4.87889C21 5.75757 21 7.17179 21 10.0002V16.0002C21 18.8286 21 20.2429 20.1213 21.1215C19.2426 22.0002 17.8284 22.0002 15 22.0002H9C6.17157 22.0002 4.75736 22.0002 3.87868 21.1215C3 20.2429 3 18.8286 3 16.0002V10.0002C3 7.17179 3 5.75757 3.87868 4.87889C4.64706 4.11051 5.82497 4.01406 8 4.00195"
                          stroke="#fff"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M8 14H16"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M7 10.5H17"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9 17.5H15"
                          stroke="#fff"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M8 3.5C8 2.67157 8.67157 2 9.5 2H14.5C15.3284 2 16 2.67157 16 3.5V4.5C16 5.32843 15.3284 6 14.5 6H9.5C8.67157 6 8 5.32843 8 4.5V3.5Z"
                          stroke="#fff"
                          strokeWidth="1.5"
                        />
                      </svg>
                    }
                  >
                    <motion.div className="panel bg-black h-full xl:col-span-4 w-[400px]">
                      <motion.div className="relative">
                        <motion.h1 className="text-2xl  font-bold">
                          {animeInfo?.data.anime.info.name}
                        </motion.h1>
                        {/* <Link
              to={`/watch/movie/${animeInfo?.id}`}
              className="btn dark:bg-[#1b2e4b] border-secondary w-28 mb-5 outline-none"
              onClick={() => handleAddToCurrentlyWatching(animeInfo)}
            >
              play
            </Link> */}
                        <motion.div className="py-4 flex items-center">
                          <motion.p className="text-xs text-[#38211E] bg-[#E45F3A] mr-2  px-1 rounded">
                            {animeInfo?.data.anime.info.stats.rating}
                          </motion.p>
                          <motion.div>
                            <motion.span className=" text-xs text-[#E45F3A] bg-[#38211E] rounded  px-1   inline-block">
                              {animeInfo?.data.anime.info.stats.episodes.sub}
                            </motion.span>
                            <motion.span className="text-xs bg-[#153727] rounded text-[#36CB68] px-1  ml-2  inline-block">
                              {animeInfo?.data.anime.info.stats.episodes.dub}
                            </motion.span>
                          </motion.div>

                          <motion.p className="text-xs ml-2">
                            {animeInfo?.data.anime.info.stats.type}
                          </motion.p>
                        </motion.div>

                        <motion.p>
                          {animeInfo?.data.anime.info.description.slice(
                            0,
                            255
                          ) + "..."}
                        </motion.p>

                        <motion.div className="flex gap-2 flex-wrap">
                          <motion.div className=" glass-effect mt-5 p-2 w-full rounded-md">
                            <motion.h3 className="text-md font-bold mr-2">
                              Aired:{" "}
                              <motion.span className="font-normal">
                                {animeInfo?.data.anime.moreInfo.aired}
                              </motion.span>
                            </motion.h3>

                            <motion.h3 className="text-md font-bold mr-2">
                              Status:{" "}
                              <motion.span className="font-normal">
                                {animeInfo?.data.anime.moreInfo.status}
                              </motion.span>
                            </motion.h3>

                            <motion.div className="flex flex-wrap">
                              <motion.h3 className="text-md font-bold mr-2">
                                Genres:
                              </motion.h3>
                              <motion.ul className="flex flex-wrap">
                                {animeInfo?.data.anime.moreInfo.genres.map(
                                  (genre, index) => (
                                    <li
                                      key={index}
                                      className="glass-effect text-white ml-2 mb-2 rounded-full px-3 py-1"
                                    >
                                      {genre}
                                    </li>
                                  )
                                )}
                              </motion.ul>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  </Dropdown>
                </motion.div>
              </motion.div>
            </LayoutGroup>
          </>
        ))}
      </div>
    </div>
  );
};

export default Popular;
