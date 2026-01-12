import styled from "styled-components";
import { motion } from "framer-motion";

export const TvShowContainer = styled(motion.div)`
  // width: 100%;
  // margin-left: -15px;
  min-height: 6em;
  display: flex;
  border-bottom: 2px solid #d8d8d852;
  // padding: 6px 6px;
  border: solid 2px #555;
  border-radius: 6px;
  margin: 2px 0;
  // align-items: center;

  &:hover {
    border: solid 2px purple;
  }
`;

export const Thumbnail = styled.div`
  width: auto;
  // height: 100%;
  display: flex;
  flex: 0.65;

  img {
    width: auto;
    height: 100%;
    border-radius: 6px;
  }
`;

export const Name = styled(motion.h4)`
  font-size: 21px;

  color: #fff;
  margin-top: 5px;
  margin-left: 10px;
  flex: 2.5;
  display: flex;
`;
