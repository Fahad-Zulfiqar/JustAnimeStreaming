import { useLocation, useNavigate } from "react-router-dom";
import { WATCHURL } from "../contants";
import AnimeCard from "../components/AnimeCard";
import useAnimeSeasons from "../hooks/useAnimeSeasons";
import useAnimeEpisodeNumber from "../hooks/useAnimeEpisodeNumber";
import { useEffect, useState } from "react";
import useAnimeInfo from "../hooks/useAnimeInfo";

const Watch: React.FC = () => {
  const { search, pathname } = useLocation();
  const animeId = pathname.split("/")[2];
  const episodeIdFromUrl = search.split("=")[1];

  const [activeEpisodeId, setActiveEpisodeId] = useState<string | null>(null);
  const [version, setVersion] = useState("sub");
  const [currentEmbedUrl, setCurrentEmbedUrl] = useState<string | null>(null);

  // NEW STATE: To track if the minimum spinner display time has passed
  const [minSpinnerTimeElapsed, setMinSpinnerTimeElapsed] = useState(false);

  const { data: animeInfo } = useAnimeSeasons(animeId);
  const { data: animeVersions } = useAnimeInfo(animeId);
  const { data: animeEpisode } = useAnimeEpisodeNumber(animeId!);

  const [currentPage, setCurrentPage] = useState(0);
  const episodesPerPage = 50;
  const navigate = useNavigate();

  // Effect 1: Determine which episode to load initially or when URL/animeEpisode data changes
  useEffect(() => {
    if (episodeIdFromUrl) {
      setActiveEpisodeId(episodeIdFromUrl);
    } else if (animeEpisode && animeEpisode.data.episodes.length > 0) {
      const firstEpisodeId =
        animeEpisode.data.episodes[0].episodeId.split("?")[1];
      navigate(`/watch/${animeId}?${firstEpisodeId}`);
    }
  }, [episodeIdFromUrl, animeEpisode, navigate, animeId]);

  // Effect 2: Generate and set the embed URL based on activeEpisodeId and version
  useEffect(() => {
    if (activeEpisodeId) {
      // 1. Immediately hide the iframe and reset the minimum time flag
      setCurrentEmbedUrl(null);
      setMinSpinnerTimeElapsed(false);

      // 2. Start a timer for the actual URL to be "ready" (your 2-second delay)
      const urlReadyTimer = setTimeout(() => {
        const url = `${WATCHURL}/${activeEpisodeId}/${version}`;
        setCurrentEmbedUrl(url); // Set the URL after 2 seconds
      }, 2000); // This is your simulated content load time

      // 3. Start a separate timer for the minimum spinner display (1 second)
      const minDisplayTimer = setTimeout(() => {
        setMinSpinnerTimeElapsed(true); // Set this flag to true after 1 second
      }, 1000); // Minimum 1 second display for the spinner

      // Cleanup function for both timers
      return () => {
        clearTimeout(urlReadyTimer);
        clearTimeout(minDisplayTimer);
      };
    } else {
      // If no activeEpisodeId, ensure spinner shows by keeping currentEmbedUrl null
      setCurrentEmbedUrl(null);
      setMinSpinnerTimeElapsed(false); // Reset this too
    }
  }, [WATCHURL, activeEpisodeId, version]); // Dependencies: re-run if activeEpisodeId or version changes

  const handleEpisodeClick = (clickedEpisodeId: string) => {
    navigate(`/watch/${animeId}?${clickedEpisodeId}`);
    setActiveEpisodeId(clickedEpisodeId);
  };

  const handleSeasonClick = (seasonId: string) => {
    navigate(`/watch/${seasonId}`);
    setActiveEpisodeId(null); // Reset active episode to trigger spinner for new season
  };

  const handleEpisodeVersion = (v: string) => {
    setVersion(v);
  };

  const currentEpisodes = animeEpisode?.data.episodes.slice(
    currentPage * episodesPerPage,
    (currentPage + 1) * episodesPerPage
  );
  const totalPages = Math.ceil(
    (animeEpisode?.data.episodes.length || 0) / episodesPerPage
  );

  return (
    <div>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6 rounded-md">
        <div className=" h-full xl:col-span-3">
          <div className=" rounded-2xl overflow-hidden  ">
            <div>
              <div className="relative video-container ">
                {/* Anifree text always shows if currentEmbedUrl is available (even if spinner is still active) */}
                {currentEmbedUrl && (
                  <p className="absolute top-2 right-2 text-[#3b3f5c] font-bold">
                    Anifree
                  </p>
                )}
                {/*
                  Conditional rendering for iframe:
                  Show iframe ONLY if currentEmbedUrl is set AND the minimum spinner time has elapsed.
                  Otherwise, show the spinner.
                */}
                {currentEmbedUrl && minSpinnerTimeElapsed ? (
                  <iframe
                    src={currentEmbedUrl}
                    title={"Anime player"}
                    className="w-full h-[350px] md:h-[550px]"
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="flex items-center justify-center w-full h-[350px] md:h-[550px] bg-[#000]">
                    <span className="w-10 h-10">
                      <span className="animate-ping inline-flex h-full w-full rounded-full bg-info"></span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
          {animeInfo?.data?.seasons && animeInfo.data.seasons.length > 0 ? (
            <div className="glass-effect rounded-lg flex flex-wrap gap-4 p-4 mt-5">
              {animeInfo.data.seasons.map((s, i) => (
                <div
                  key={i}
                  className="relative cursor-pointer"
                  onClick={() => handleSeasonClick(s.id)}
                >
                  <img
                    src={s.poster}
                    alt={s.title}
                    className="w-32 h-[70px] rounded-md object-cover opacity-70 hover:opacity-90"
                    style={{ filter: "blur(1px)" }}
                  />
                  <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 font-bold">
                    {s.title.startsWith("Season")
                      ? s.title.slice(0, 8)
                      : s.title.slice(0, 11)}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className=" panel glass-effect h-full ">
          <div className="relative">
            <div className="flex justify-between mb-1 items-center">
              <h3 className="font-bold">Servers</h3>
              <div className=" flex ">
                {animeVersions?.data.anime.info.stats.episodes.sub && (
                  <span
                    className={`text-xs ${
                      version === "sub"
                        ? "bg-[#38211E] text-[#E45F3A]"
                        : "bg-gray-700 text-gray-400"
                    } rounded px-1 inline-block cursor-pointer`}
                    onClick={() => handleEpisodeVersion("sub")}
                  >
                    sub
                  </span>
                )}
                {animeVersions?.data.anime.info.stats.episodes.dub && (
                  <span
                    className={`text-xs ${
                      version === "dub"
                        ? "bg-[#153727] text-[#36CB68]"
                        : "bg-gray-700 text-gray-400"
                    } rounded px-1 ml-2 inline-block cursor-pointer`}
                    onClick={() => handleEpisodeVersion("dub")}
                  >
                    dub
                  </span>
                )}
              </div>
            </div>
            <div className="flex justify-between mb-1">
              <h3 className="font-bold">Episodes</h3>
              <div>
                <button
                  className="px-2 rounded-sm"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 0))
                  }
                  disabled={currentPage === 0}
                >
                  Prev
                </button>
                <button
                  className="px-2 rounded-sm"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages - 1))
                  }
                  disabled={currentPage >= totalPages - 1}
                >
                  Next
                </button>
              </div>
            </div>
            <div className="bg-[#ccc] w-full h-[1px]"></div>
            <div className="flex flex-wrap gap-2 rounded-xl overflow-hidden mt-2">
              {currentEpisodes?.map((episode) => (
                <button
                  key={episode.episodeId}
                  className={`py-2 px-4 glass-effect rounded-md text-white ${
                    episode.episodeId.split("?")[1] === activeEpisodeId
                      ? "bg-blue-600"
                      : ""
                  }`}
                  onClick={() =>
                    handleEpisodeClick(episode.episodeId.split("?")[1])
                  }
                >
                  {episode.number}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <AnimeCard id={animeId} />
      <div className="share-buttons ">
        <div className="flex items-center share-buttons-block">
          <img src="/share-icon.gif" alt="" className="w-24 h-24 rounded-xl" />
          <div className="sbb-title">
            <span>Share Anifree</span>
            <p className="mb-0">to your friends</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Watch;
