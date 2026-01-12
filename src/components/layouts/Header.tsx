import { useState, type FormEvent } from "react";
import { CiSquareRemove } from "react-icons/ci";
import { Link, NavLink } from "react-router-dom";
import useSearch from "../../hooks/useSearch";
// import { SearchBar } from "../SearchBar/index";

const Header = () => {
  // const [shows, setShows] = useState<TvShow[]>([]);
  const [search, setSearch] = useState("");
  const [isResultsVisible, setResultsVisible] = useState(false);

  // Use the custom hook for searching TV shows
  const { data: shows } = useSearch(search);

  const searchData = (e: FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      setResultsVisible(true);
    } else {
      setSearch("");
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    if (e.target.value === "") {
      setResultsVisible(false);
    } else {
      setResultsVisible(false);
    }
  };

  const handleShowClick = () => {
    setResultsVisible(false); // Hide results when a show is clicked
    setSearch("");
  };

  // Use the custom hook for searching TV shows
  // const { data: shows, isLoading } = useSearch(search);
  // const skeletons = [1, 2, 3, 4, 5, 6];

  // const [isAuthenticated, setIsAuthenticated] = useState(false); // Manage authentication state

  // const handleSignIn = () => {
  //   // Logic for signing in the user
  //   // After successful sign-in, set isAuthenticated to true
  //   setIsAuthenticated(true);
  // };

  // https://api.themoviedb.org/3/search/tv

  // const fetchTvShows = async (search: string) => {
  //   if (!search) return;
  //   try {
  //     const {
  //       data: { results },
  //     } = await axios.get<{ results: TvShow[] }>(`${baseUrl}search/multi`, {
  //       params: {
  //         api_key: apiKey,
  //         query: search,
  //         page: 1,
  //       },
  //     });

  //     setShows(results);
  //     setResultsVisible(true);
  //     // console.log("Search Results:", results);
  //   } catch (error) {
  //     console.error("Error fetching TV shows:", error);
  //   }
  // };

  // console.log(shows.filter((show) => show.name));

  return (
    <header className={"relative dark"}>
      <div className="shadow-sm">
        <div className="relative  flex w-full items-center px-5 py-2.5  dark:bg-black">
          <div className="horizontal-logo flex justify-between items-center ltr:mr-2 rtl:ml-2 relative">
            <Link to="/" className="main-logo flex items-center shrink-0">
              {/* <img
                className="w-8 ltr:-ml-1 rtl:-mr-1 inline"
                src="/logo.png"
                alt="logo"
              /> */}
              <h1 className="text-3xl font-bold">Anifree</h1>
            </Link>
          </div>

          <div className="sm:flex-1 ltr:sm:ml-0 ltr:ml-auto sm:rtl:mr-0 rtl:mr-auto flex items-center space-x-1.5 lg:space-x-2 rtl:space-x-reverse dark:text-[#d0d2d6]"></div>

          <div>
            {/* <SearchBar /> */}
            <div className="sm:ltr:mr-auto sm:rtl:ml-auto">
              <form
                className={`${
                  search && "!block"
                } sm:relative absolute inset-x-0 sm:top-0 top-1/2 sm:translate-y-0 -translate-y-1/2 sm:mx-0 mx-4 z-10 sm:block `}
                onSubmit={searchData}
              >
                <div className="relative">
                  <input
                    type="text"
                    className="form-input   peer sm:bg-transparent bg-gray-100 placeholder:tracking-widest"
                    placeholder="Search anime..."
                    value={search} // Bind the input value to the search state
                    onChange={handleSearchChange}
                  />
                  <button
                    type="button"
                    className="absolute left-[85%] w-9 h-9 inset-0  appearance-none peer-focus:text-primary"
                  >
                    <svg
                      className="mx-auto"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="11.5"
                        cy="11.5"
                        r="9.5"
                        stroke="#fff"
                        strokeWidth="1.5"
                        opacity="0.5"
                      />
                      <path
                        d="M18.5 18.5L22 22"
                        stroke="#fff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </form>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="search_btn sm:hidden p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:bg-white-light/90 dark:hover:bg-dark/60"
              >
                <svg
                  className="w-4.5 h-4.5 mx-auto dark:text-[#d0d2d6]"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#fff"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="11.5"
                    cy="11.5"
                    r="9.5"
                    stroke="#fff"
                    strokeWidth="1.5"
                    opacity="0.5"
                  />
                  <path
                    d="M18.5 18.5L22 22"
                    stroke="#fff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          {/* <div>
            <Link
              to="/genre/ai/chat"
              className="block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60 ml-3"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  r="3"
                  transform="matrix(-1 0 0 1 19 5)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  opacity="0.5"
                  d="M14 2.20004C13.3538 2.06886 12.6849 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.17712 17.6006L2.58151 19.8267C2.32295 20.793 3.20701 21.677 4.17335 21.4185L6.39939 20.8229C6.78393 20.72 7.19121 20.7791 7.54753 20.9565C8.88837 21.6244 10.4003 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Link>
          </div> */}

          {/* <div className="grid place-content-center w-10 h-10 border border-white-dark/20 dark:border-[#191e3a] rounded-full ml-3">
            <Link
              to="/genre/auth/boxed-signin"
              className=" !py-3 hover:text-blue-500"
              // onClick={handleSignIn}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="cursor-pointer"
              >
                <circle
                  cx="12"
                  cy="6"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M15 20.6151C14.0907 20.8619 13.0736 21 12 21C8.13401 21 5 19.2091 5 17C5 14.7909 8.13401 13 12 13C15.866 13 19 14.7909 19 17C19 17.3453 18.9234 17.6804 18.7795 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </Link>
          </div> */}
        </div>

        {/* horizontal menu */}
        <ul className="horizontal-menu flex flex-wrap py-1.5 font-semibold px-6 lg:space-x-1.5 xl:space-x-8 rtl:space-x-reverse bg-white border-t border-[#ebedf2] dark:border-[#191e3a] dark:bg-[#0e1726] text-black dark:text-white-dark">
          <li className="menu nav-item relative">
            <Link to="/">
              <button type="button" className="nav-link">
                <div className="flex items-center">
                  <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                    HOME
                  </span>
                </div>
              </button>
            </Link>
          </li>
          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                  GENRES
                </span>
              </div>
              <div className="right_arrow">
                <svg
                  className="rotate-90"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 5L15 12L9 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
            <ul className="sub-menu w-[400px]">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <li>
                    <NavLink to="/genre/action">Action</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/adventure">Adventure</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/cars">Cars</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/comedy">Comedy</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/dementia">Dementia</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/demons">Demons</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/drama">Drama</NavLink>
                  </li>
                </div>

                <div>
                  <li>
                    <NavLink to="/genre/ecchi">Ecchi</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/fantasy">Fantasy</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/game">Game</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/harem">Harem</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/historical">Historical</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/horror">Horror</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/josei">Josei</NavLink>
                  </li>
                </div>

                <div>
                  <li>
                    <NavLink to="/genre/kids">Kids</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/magic">Magic</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/martial-arts">Martial Arts</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/mecha">Mecha</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/military">Military</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/music">Music</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/mystery">Mystery</NavLink>
                  </li>
                </div>

                <div>
                  <li>
                    <NavLink to="/genre/police">Police</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/psychological">Psychological</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/romance">Romance</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/samurai">Samurai</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/school">School</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/sci-fi">Sci Fi</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/seinen">Seinen</NavLink>
                  </li>
                </div>

                <div>
                  <li>
                    <NavLink to="/genre/shoujo">Shoujo</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/shoujo-ai">Shoujo Ai</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/shounen">Shounen</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/shounen-ai">Shounen Ai</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/slice-of-life">Slice of Life</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/space">Space</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/sports">Sports</NavLink>
                  </li>
                </div>

                <div>
                  <li>
                    <NavLink to="/genre/super-power">Super Power</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/supernatural">Supernatural</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/thriller">Thriller</NavLink>
                  </li>
                  <li>
                    <NavLink to="/genre/vampire">Vampire</NavLink>
                  </li>
                  {/* <li>
                    <NavLink to="/genre/yaoi">Yaoi</NavLink>
                  </li> */}
                  {/* <li>
                    <NavLink to="/genre/yuri">Yuri</NavLink>
                  </li> */}
                  <li>
                    <NavLink to="/genre/parody">Parody</NavLink>
                  </li>
                </div>
              </div>
            </ul>
          </li>
          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                  TYPES
                </span>
              </div>
              <div className="right_arrow">
                <svg
                  className="rotate-90"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 5L15 12L9 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
            <ul className="sub-menu">
              <li>
                <NavLink to="/movies">Movie</NavLink>
              </li>
              <li>
                <NavLink to="/tv">Tv</NavLink>
              </li>
              <li>
                <NavLink to="/specials">Specials</NavLink>
              </li>
              <li>
                <NavLink to="/ova">Ova</NavLink>
              </li>
              <li>
                <NavLink to="/ona">Ona</NavLink>
              </li>
            </ul>
          </li>
          <li className="menu nav-item relative">
            <button type="button" className="nav-link">
              <div className="flex items-center">
                <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                  LANGUAGE
                </span>
              </div>
              <div className="right_arrow">
                <svg
                  className="rotate-90"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9 5L15 12L9 19"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
            <ul className="sub-menu">
              <li>
                <NavLink to="/sub-animes">Sub</NavLink>
              </li>
              <li>
                <NavLink to="/dub-animes">Dub</NavLink>
              </li>
            </ul>
          </li>
          <li className="menu nav-item relative">
            <Link to="/popular">
              <button type="button" className="nav-link">
                <div className="flex items-center">
                  <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                    POPULAR
                  </span>
                </div>
              </button>
            </Link>
          </li>
          <li className="menu nav-item relative">
            <Link to="/updates">
              <button type="button" className="nav-link">
                <div className="flex items-center">
                  <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                    UPDATES
                  </span>
                </div>
              </button>
            </Link>
          </li>
          <li className="menu nav-item relative">
            <Link to="/recently">
              <button type="button" className="nav-link">
                <div className="flex items-center">
                  <span className="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                    TOP-AIRING
                  </span>
                </div>
              </button>
            </Link>
          </li>
        </ul>
        {isResultsVisible && (
          <div className="  glass-effect p-5">
            <div
              className="flex justify-center cursor-pointer"
              onClick={handleShowClick}
            >
              <CiSquareRemove size={35} />
            </div>
            <div className="flex overflow-x-auto space-x-2 whitespace-nowrap scrollbar-hidden mt-5">
              {shows?.data.animes.map((show) => {
                // console.log(`Show ID: ${show.id}, Show Object:`, show);

                // // Check if type is defined and handle accordingly
                // const linkPath =
                //   show.media_type && show.media_type === "tv"
                //     ? `/tv/${show.id}`
                //     : `/movie/${show.id}`;
                // console.log(linkPath);
                return (
                  <div
                    key={show.id}
                    className="border border-[#ebedf2] dark:border-[#191e3a] rounded-md bg-white dark:bg-black shadow-[0px_0px_2px_0px_rgba(145,158,171,0.20),_0px_12px_24px_-4px_rgba(145,158,171,0.12)] min-w-[150px] max-w-[200px]" // Set min and max width
                    // onClick={() => handleAddToCurrentlyWatching(show)}
                  >
                    {/* <h4>{show.type}</h4> */}
                    <div
                      className="rounded-md overflow-hidden shadow-[0_6px_10px_0_rgba(0,0,0,0.14),_0_1px_18px_0_rgba(0,0,0,0.12),_0_3px_5px_-1px_rgba(0,0,0,0.20)]"
                      onClick={handleShowClick}
                    >
                      <Link to={`/watch/${show.id}`}>
                        <img
                          src={
                            show.poster ? `${show.poster}` : "/no-poster.jpg"
                          }
                          alt={show.name}
                          className="object-cover h-64 w-full"
                        />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
      <div className="absolute bottom-0 w-full h-[1px] bg-[#22364D]"></div>
    </header>
  );
};

export default Header;
