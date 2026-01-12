import styled from "styled-components";
import { motion } from "framer-motion";
import { devices } from "../../constant";

export const SearchBarContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  width: 350px;
  // height: 3.8em;
  background-color: #000;

  border-radius: 6px;
  box-shadow: 0px 2px 12px 3px rgba(0, 0, 0, 0.14);
  //   overflow-x:hidden:
  position: absolute;
  right: 130px;
  top: 20px;

  border-radius: 24px;

  @media ${devices.xs} {
    width: 250px;
    /* margin: 0 auto; */
  }
`;

export const SearchInputContainer = styled.div`
  width: 100%;
  // min-height: 4em;
  display: flex;
  align-items: center;
  position: relative;
  padding: 12px 12px 12px 18px;
`;

export const SearchInput = styled.input`
  width: 100%;
  height: 100%;
  outline: none;
  border: none;
  font-size: 21px;
  color: #fff;
  font-weight: 500;
  border-radius: 6px;
  background-color: transparent;

  &:focus {
    outline: none;
    &::placeholder {
      opacity: 0;
    }
  }

  &::placeholder {
    color: #bebebe;
    transition: all 250ms ease-in-out;
  }
`;

// const SearchIcon = styled.span`
//   color: #bebebe;
//   font-size: 27px;
//   margin-right: 10px;
//   margin-top: 6px;
//   vertical-align: middle;
// `;

export const CloseIcon = styled(motion.span)`
  color: #bebebe;
  font-size: 23px;
  position: absolute;
  top: 12px;
  right: 25px;
  // vertical-align: middle;
  transition: all 200ms ease-in-out;
  cursor: pointer;

  &:hover {
    color: #dfdfdf;
  }
`;

export const CloseDiv = styled.div`
  /* display: flex;
  justify-content: flex-end; */
  // margin-bottom: 15px;

  position: fixed;
  width: 34%;
  margin-bottom: 20px;
  background-color: black;
  /* z-index: 99; */
`;

export const CloseIcon2 = styled(motion.span)`
  font-size: 26px;
  cursor: pointer;
  display: flex;
  justify-content: flex-end;
  margin-top: 12.5px;
  margin-bottom: 20px;
  /* margin-bottom: 50px;
  z-index: 99; */
  /* position: fixed;
  background-color: yellow; */
`;

// const LineSeperator = styled.span`
//   display: flex;
//   min-width: 100%;
//   min-height: 2px;
//   background-color: #d8d8d878;
// `;

export const SearchContent = styled.div`
  width: 35%;
  background-color: #000;

  height: 600%;
  display: flex;
  flex-direction: column;
  padding-left: 0.4em;
  overflow-y: auto;
  //   overflow-x: hidden;
  //   position: absolute;

  position: absolute;
  right: 80px;
  top: 90px;

  &::-webkit-scrollbar {
    width: 5px;
  }

  /* Track */
  &::-webkit-scrollbar-track {
    box-shadow: inset 0 0 5px grey;
    // border-radius: 10px;
  }

  /* Handle */
  &::-webkit-scrollbar-thumb {
    background: #5c5c5c;
    border-radius: 10px;
  }

  /* Handle on hover */
  &::-webkit-scrollbar-thumb:hover {
    background: #5c5c5c;
  }
`;

export const LoadingWrapper = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
