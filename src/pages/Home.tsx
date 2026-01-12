import LatestCompletedAnimes from "../components/LatestCompletedAnimes";
import LatestEpisodeAnime from "../components/LatestEpisodeAnimes";
import SwiperSlider from "../components/SwiperSlider";

import MostFavoriteAnimes from "../components/MostFavoriteAnimes";
import MostPopularAnimes from "../components/MostPopularAnimes";
import SideNav from "../components/layouts/SideNav";

const Home = () => {
  return (
    <div>
      <SwiperSlider />

      <div className="share-buttons ">
        <div className="flex items-center share-buttons-block">
          <img src="/share-icon.gif" alt="" className="w-24 h-24 rounded-xl" />

          <div className="sbb-title">
            <span>Share Anifree</span>
            <p className="mb-0">to your friends</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6 rounded-md">
        <div className=" h-full xl:col-span-3">
          <LatestEpisodeAnime />
        </div>
        {/* second div */}
        <div className=" panel glass-effect h-full ">
          <SideNav />
        </div>
      </div>

      <div className="flex gap-4 mt-5 flex-wrap">
        <MostPopularAnimes />
        <MostFavoriteAnimes />
        <LatestCompletedAnimes />
      </div>
    </div>
  );
};

export default Home;
