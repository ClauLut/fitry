import { Link } from "@monorepo/common/components/essentials/link/Link";
import styled from "styled-components";
import { Colors } from "../../../../util/Colors";
import { View } from "../../../essentials/view/View";

export const StyledLink = styled(Link)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  border: none;
  background: none;
  cursor: pointer;
`;

export const StyledColorContainer = styled(View)`
  background-color: ${Colors.Yellow500};
  display: flex;
  flex-direction: column;
  border-radius: 25px;
  position: relative;
  padding: 5px;
`;

export const StyledWhiteContainer = styled(View)`
  background-color: ${Colors.White};
  height: 100%;
  width: 100%;
  border-radius: 3rem;
  display: flex;
  flex-direction: column;
  top: 13rem;
`;

export const StyledHeaderContainer = styled(View)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 7rem;
  flex-wrap: wrap;
  z-index: 20;
  height: 60px;
`;

export const StyledProfileImageContainer = styled(View)`
  position: absolute;
  margin-top: -30px;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 1.5rem;
`;

export const StyledTagContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 4rem;
`;

export const StyledInfoTextContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 0.5rem;
  gap: 0.5rem;
`;

export const StyledWhiteTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  margin-top: 20px;
`;

export const StyledRootContainer = styled(View)`
  position: relative;
`


export const TagContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 5px;
  overflow-x: scroll;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  ::-webkit-scrollbar {
    display: none;
  }
`
