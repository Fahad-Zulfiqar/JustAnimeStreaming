import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css"; // Import Swiper styles
import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import MTVData from "../data/MTVData.json";
// import { baseImage } from "../constants";
import { Link } from "react-router-dom";
import useSpotSlider from "../hooks/useSpotSlider";
import { useState } from "react";
import useAnimeEpisodeNumber from "../hooks/useAnimeEpisodeNumber";

// interface MTV {
//   id: number;
//   poster: string;
//   name: string;
//   overview: string;
//   media_type?: string;
// }

// SwiperSlider component
const SwiperSlider = () => {
  // const items: MTV[] = MTVData;
  const [animeId, setAnimeId] = useState<string>();
  const { data: animeEpisode } = useAnimeEpisodeNumber(animeId!);
  const { data: items } = useSpotSlider();
  return (
    <div className="h-[85vh] max-w[85vw] rounded-xl overflow-hidden mb-5">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]} // Pass modules here
        navigation={{
          nextEl: ".swiper-button-next-ex2",
          prevEl: ".swiper-button-prev-ex2",
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 10000 }}
        className="swiper  mx-auto h-full  "
        id="slider2"
      >
        {items?.data.spotlightAnimes.map((item, i) => (
          <SwiperSlide key={i}>
            <img
              src={`${item.poster}`}
              className=" w-full h-full object-cover"
              alt="itemImage"
            />
            <div className="absolute inset-0 bg-black opacity-50 z-[998]"></div>
            <div className="absolute bottom-10 z-[999] text-white sm:left-5 md:left-12 sm:w-full md:w-[42%] glass-effect p-4 rounded-md overflow-hidden">
              <div className="sm:text-3xl text-base font-bold">
                {item.name.length > 44
                  ? item.name.slice(0, 45) + "..."
                  : item.name}
              </div>
              <div className="glass-effect sm:w-full md:w-[80%]  my-4 rounded-md overflow-hidden">
                {item.otherInfo.map((info, index) => (
                  <span key={index} className="inline-block p-5">
                    {info}
                  </span>
                ))}

                <span className=" text-xs text-[#E45F3A] bg-[#38211E] rounded  px-2 py-1   inline-block">
                  {item.episodes.sub}
                </span>
                {item.episodes.dub && (
                  <span className="text-xs bg-[#153727] rounded text-[#36CB68] px-2 py-1  ml-2  inline-block">
                    {item.episodes.dub}
                  </span>
                )}
              </div>
              <div className="mt-1 w-4/5 text-base sm:block hidden font-medium">
                {item.description.slice(0, 218) + "..."}
              </div>
              <div
                className="flex mt-4"
                onMouseEnter={() => setAnimeId(item.id)}
              >
                <Link
                  to={`watch/${animeEpisode?.data.episodes[0].episodeId}`}
                  className=" w-36 btn btn-primary"
                >
                  Watch Now
                </Link>
                {/* <Link
                  to={
                    item.media_type === "tv"
                      ? `/tv/${item.id}`
                      : `/movie/${item.id}`
                  }
                  className="ml-2 w-36 btn btn-dark"
                >
                  More Info
                </Link> */}
              </div>
            </div>
          </SwiperSlide>
        ))}
        {/* <button className="swiper-button-prev-ex2 grid place-content-center ltr:left-2 rtl:right-2 p-1 transition text-primary hover:text-white border border-primary hover:border-primary hover:bg-primary rounded-full absolute z-[999] top-1/2 -translate-y-1/2">
          <svg>...</svg>
        </button>
        <button className="swiper-button-next-ex2 grid place-content-center ltr:right-2 rtl:left-2 p-1 transition text-primary hover:text-white border border-primary hover:border-primary hover:bg-primary rounded-full absolute z-[999] top-1/2 -translate-y-1/2">
          <svg>...</svg>
        </button> */}
      </Swiper>
    </div>
  );
};

export default SwiperSlider;
