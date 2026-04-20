import styled from "styled-components";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "../../../essentials/view/View";
import { Colors } from "../../../../util/Colors";
import { Badge } from "../../../base/badge/Badge";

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
  background-color: ${Colors.Yellow100};
  display: flex;
  flex-direction: column;
  border-radius: 25px;
  position: relative;
  padding: 5px;
`;

export const StyledProfileImageContainer = styled(View)`
  position: absolute;
  margin-top: -30px;
`;

export const StyledLocationText = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 0.4rem;
  justify-content: center;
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

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 1.5rem;
`;

export const StyledInfoTextContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  gap: 0.5rem;
`;

export const StyledWhiteTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  margin-top: 10px;
`;

export const StyledRootContainer = styled(View)`
  position: relative;
`;

export const StyledContentContainer = styled(View)`
  position: relative;
`;

export const StyledTabsetContainer = styled(View)`
  margin-bottom: 2rem;
  margin-top: 2rem;
  width: 100%;
  display: flex;
  justify-content: center;
`;


export const StyledMemberContainer = styled(View)`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
`;

export const StyledMembersCounter = styled(View)`
  width: 100%;
  display: flex;
  justify-content: center;
`;

export const PostingsContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-items: center;
  width: 100%;
`;

export const BadgeContainer = styled(View)`
  display: flex;
  justify-content: center;
`;

export const StyledBadge = styled(Badge)`
  position: fixed;
  z-index: 500;
  transform: translateY(20px);
  transition: transform 1s ease-in;
`;