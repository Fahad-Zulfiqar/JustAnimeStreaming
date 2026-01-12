import { IoClose, IoSearch } from "react-icons/io5";
import { useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import RingLoader from "react-spinners/RingLoader";
import { useDebounce } from "../../hooks/debouncehook";
import axios from "axios";
import { TvAnime } from "../Animes/index";
import { Link } from "react-router-dom";
import {
  SearchBarContainer,
  SearchInput,
  SearchContent,
  CloseIcon,
  SearchInputContainer,
  CloseDiv,
  CloseIcon2,
} from "./style";

// const containerTransition = {
//   type: "spring",
//   damping: 22,
//   stiffness: 150,
// };

export function SearchBar() {
  // const [isExpanded, setIsExpanded] = useState(false);

  const inputRef = useRef();

  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [tvAnime, setTvAnime] = useState([]);

  const isEmpty = !tvAnime || tvAnime.length === 0;

  // const expandContainer = () => {
  //   setIsExpanded(true);
  // };

  const collapseContainer = () => {
    // setIsExpanded(false);
    setSearchQuery("");
    setLoading(false);
    setTvAnime([]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const changeHandle = (e) => {
    e.preventDefault();
    setSearchQuery(e.target.value);
  };

  const prepareSearchQuery = (q) => {
    const urlSearch = `https://anifree.vercel.app/anime/search?q=${q}&page=1`;
    return encodeURI(urlSearch);
  };

  const SearchAnimes = async () => {
    if (!searchQuery || searchQuery.trim() === "") return;

    setLoading(true);

    const URL = prepareSearchQuery(searchQuery);

    const response = await axios
      .get(URL)
      .catch((error) => console.log("Error: ", error));

    if (response) {
      // console.log("Response: ", response.data.animes);
      setTvAnime(response.data.animes);
    }

    setLoading(false);
  };

  useDebounce(searchQuery, 1000, SearchAnimes);
  // console.log(`value: `, searchQuery);

  return (
    <div>
      <SearchBarContainer
      // animate={isExpanded ? "expanded" : "collapsed"}
      // variants={containerVariants}
      // transition={containerTransition}
      // ref={parentRef}
      >
        <SearchInputContainer>
          {/* <SearchIcon>
            <IoSearch />
          </SearchIcon> */}
          <SearchInput
            placeholder="Search for animes"
            // onFocus={expandContainer}
            ref={inputRef}
            value={searchQuery}
            onChange={changeHandle}
          />
          <AnimatePresence>
            {isLoading ? (
              <CloseIcon
                key="close-icon"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                // onClick={collapseContainer}
                transition={{ duration: 0.2 }}
              >
                {/* <IoClose /> */}
                <RingLoader loading color="#fff" size={20} />
              </CloseIcon>
            ) : (
              <CloseIcon>
                <IoSearch />
              </CloseIcon>
            )}
          </AnimatePresence>
        </SearchInputContainer>
      </SearchBarContainer>

      {searchQuery && (
        <SearchContent className="z-50">
          {!isLoading && !isEmpty && (
            <>
              <div style={{ marginBottom: "65px" }}>
                <CloseDiv>
                  <CloseIcon2
                    key="close-icon"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={collapseContainer}
                    transition={{ duration: 0.2 }}
                  >
                    <IoClose color="#fff" />
                  </CloseIcon2>
                </CloseDiv>
              </div>
              {tvAnime.map((tvAnime) => (
                <div key={tvAnime.id}>
                  <Link
                    to={`/anime/info?id=${tvAnime.id}`}
                    style={{ textDecoration: "none" }}
                    onClick={collapseContainer}
                  >
                    <TvAnime poster={tvAnime.poster} name={tvAnime.name} />
                  </Link>
                </div>
              ))}
            </>
          )}
        </SearchContent>
      )}
    </div>
  );
}
