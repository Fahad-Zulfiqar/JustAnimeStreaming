import useAnimeInfo from "../hooks/useAnimeInfo";
import { motion, AnimatePresence } from "framer-motion";

const AnimeDetailCard = ({ id }: { id: string }) => {
  const { data: animeInfo } = useAnimeInfo(id);
  // lazarus-19543
  return (
    <AnimatePresence>
      <motion.div>
        <motion.div className="grid grid-cols-1 xl:grid-cols-5 gap-6 mb-6 rounded-md h-[55vh]">
          <motion.div className="bg-black glass-effect p-4 h-full flex items-center justify-center relative">
            {/* Blurred background image */}
            <motion.div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${animeInfo?.data.anime.info.poster})`,
                backgroundSize: "cover", // Ensures the image covers the entire div
                backgroundPosition: "center", // Centers the image
                filter: "blur(10px)",
                opacity: 0.5, // Applies blur to the background
                zIndex: -1, // Send the background behind other content
              }}
            ></motion.div>

            {/* Clear image on top */}
            <motion.div className="rounded-md overflow-hidden ">
              <img src={`${animeInfo?.data.anime.info.poster}`} alt="..." />
            </motion.div>
          </motion.div>

          {/* second div */}
          <motion.div className="bg-black p-4 h-full xl:col-span-4">
            <motion.div className="relative">
              <motion.h1 className="text-3xl  font-bold">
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
                {animeInfo?.data.anime.info.description.slice(0, 255) + "..."}
              </motion.p>

              <motion.div className="flex gap-2 flex-wrap">
                <motion.div className="glass-effect mt-5 p-2 w-[48%] rounded-md">
                  <motion.h3 className="text-md font-bold mr-2">
                    Japanese:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.japanese}
                    </motion.span>
                  </motion.h3>
                  <motion.h3 className="text-md font-bold mr-2">
                    Aired:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.aired}
                    </motion.span>
                  </motion.h3>
                  <motion.h3 className="text-md font-bold mr-2">
                    Premiered:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.premiered}
                    </motion.span>
                  </motion.h3>
                  <motion.h3 className="text-md font-bold mr-2">
                    Duration:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.duration}
                    </motion.span>
                  </motion.h3>
                  <motion.h3 className="text-md font-bold mr-2">
                    Status:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.status}
                    </motion.span>
                  </motion.h3>
                  <motion.h3 className="text-md font-bold mr-2">
                    MAL Score:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.malscore}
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
                            className=" text-white ml-2 mb-2 rounded-full px-3 py-1"
                          >
                            {genre}
                          </li>
                        )
                      )}
                    </motion.ul>
                  </motion.div>
                </motion.div>
                <motion.div className="glass-effect mt-5 p-2 w-[48%] rounded-md">
                  <motion.h3 className="text-md font-bold mr-2">
                    Studios:{" "}
                    <motion.span className="font-normal">
                      {animeInfo?.data.anime.moreInfo.studios}
                    </motion.span>
                  </motion.h3>
                  <motion.div className="flex flex-wrap">
                    <motion.h3 className="text-md font-bold mr-2">
                      Producers:
                    </motion.h3>
                    <motion.ul className="flex flex-wrap">
                      {animeInfo?.data?.anime?.moreInfo?.producers?.map(
                        (prod, index) => (
                          <li
                            key={index}
                            className=" text-white ml-2 mb-2 rounded-full px-3 py-1"
                          >
                            {prod}
                          </li>
                        )
                      )}
                    </motion.ul>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AnimeDetailCard;
