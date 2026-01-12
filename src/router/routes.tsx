import { lazy } from "react";
import SideNav from "../components/layouts/SideNav";

const App = lazy(() => import("../App"));
const Home = lazy(() => import("../pages/Home"));
// import Popular from "../pages/Popular";
// import Updates from "../pages/Updates";
// import Recently from "../pages/Recently";
const SubAnime = lazy(() => import("../pages/versions/sub-anime/SubAnime"));
const DubAnime = lazy(() => import("../pages/versions/dub-anime/DubAnime"));
const Movies = lazy(() => import("../pages/types/Movies"));
const Tv = lazy(() => import("../pages/types/Tv"));
const Specials = lazy(() => import("../pages/types/Specials"));
const Ova = lazy(() => import("../pages/types/Ova"));
const Ona = lazy(() => import("../pages/types/Ona"));
const Genre = lazy(() => import("../pages/Genre"));
const Popular = lazy(() => import("../pages/Popular"));
const Updates = lazy(() => import("../pages/Updates"));
const Recently = lazy(() => import("../pages/Recently"));
const Watch = lazy(() => import("../pages/Watch"));

const routes = [
  // dashboard
  {
    path: "/",
    element: <App />,
  },
  {
    index: true,
    element: <Home />,
  },
  {
    path: "/movies",
    element: <Movies />,
  },
  {
    path: "/tv",
    element: <Tv />,
  },
  {
    path: "/specials",
    element: <Specials />,
  },
  {
    path: "/ova",
    element: <Ova />,
  },
  {
    path: "/ona",
    element: <Ona />,
  },
  {
    path: "/movies",
    element: <Movies />,
  },
  {
    path: "/sub-animes",
    element: <SubAnime />,
  },
  {
    path: "/dub-animes",
    element: <DubAnime />,
  },
  {
    path: "/popular",
    element: <Popular />,
  },
  {
    path: "/detail/:id",
    element: <Popular />,
  },
  {
    path: "/updates",
    element: <Updates />,
  },
  {
    path: "/recently",
    element: <Recently />,
  },
  {
    path: "/watch/:id",
    element: <Watch />,
  },

  {
    path: "/side",
    element: <SideNav />,
  },
  {
    path: "/genre/:slug",
    element: <Genre />,
  },
];

export { routes };
