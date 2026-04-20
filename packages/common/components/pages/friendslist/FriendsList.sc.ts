import styled from "styled-components";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "../../essentials/view/View";
import { Colors } from "../../../util/Colors";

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
  background-color: ${Colors.Green500};
  height: 10rem;
  border-radius: 3rem;
  justify-content: start;
  display: flex;
  flex-direction: column;
  margin-bottom: 6rem;
`;

export const StyledHeaderContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: start;
  gap: 1rem;
  padding-top: 2rem;
  padding-left: 4rem;
  flex-wrap: wrap;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: start;
  margin-top: 0.5rem;
`;

export const StyledIconContainer = styled(View)`
  align-self: end;
  margin-right: 2rem;
  margin-top: 1.5rem;
`;

export const StyledIconFriendsContainer = styled(View)`
  align-self: end;
  margin-right: 15rem;
  margin-top: -4ourrem;
`;

export const StyledNotificationsContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const StyledTabsetContainer = styled(View)`
  margin-bottom: 4rem;
`;
