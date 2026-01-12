import { TvShowContainer, Thumbnail, Name } from "./style";

import { AnimatePresence } from "framer-motion";

export function TvAnime(props) {
  const { poster, name } = props;

  return (
    <>
      <AnimatePresence>
        <TvShowContainer
          // onClick={collapseContainer}
          transition={{ duration: 5 }}
          className="z-10"
        >
          <Thumbnail>
            <img src={poster} />
          </Thumbnail>
          <Name>{name}</Name>
        </TvShowContainer>
      </AnimatePresence>
    </>
  );
}
