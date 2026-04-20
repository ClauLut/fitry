import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { TRAINING_CREATE_CONTAINER, TRAINING_OVERVIEW_CONTAINER } from "@monorepo/common/util/Styles";
import styled from "styled-components";
import { Breakpoints } from "@monorepo/common/util/Types";

export const StyledLink = styled(Link)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  border: none;
  background: none;
  cursor: pointer;
`;

export const StyledSeeAll = styled(Link)`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const StyledColorContainer = styled(View)`
  background-color: ${Colors.Green500};
  display: flex;
  flex-direction: column;
  border-radius: 25px;
  position: relative;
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
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  padding: 0 16px 16px 16px;
  flex-wrap: wrap;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: start;
  margin-top: 0.5rem;
`;

export const StyledInnerContainer = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const StyledConnectionsContainer = styled(View)`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const StyledIconContainer = styled(View)`
  margin-left: auto;
  padding: 8px;
`;

export const StyledIconFriendsContainer = styled(View)`
  z-index: 20;
  bottom: -13px;
  right: 2.5rem;
  position: absolute;
  border-width: 15px;
  border-color: ${Colors.Green500};
`;

export const StyledTabsetContainer = styled(View)`
  margin-bottom: 32px;
  margin-top: 32px;
  display: flex;
  justify-content: center;

  @media (min-width: ${Breakpoints.M}px) {
    justify-content: flex-start;
  }
`;


export const StyledDropdownContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 440px;
  width: 100%;
`;

export const StyledTabContainer = styled(View)`
  ${TRAINING_CREATE_CONTAINER};
`;


export const StyledHeadingContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  ${TRAINING_CREATE_CONTAINER};
`;
