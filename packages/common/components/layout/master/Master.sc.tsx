import { View } from "@monorepo/common/components/essentials/view/View";
import styled, { css } from "styled-components";
import { Breakpoints } from "@monorepo/common/util/Types";

export const InnerRoot = styled(View)`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

type InnerContainerProps = {
  isPadding: boolean;
};
export const InnerContainer = styled(View)<InnerContainerProps>`
  ${(props) =>
    props.isPadding &&
    css`
      padding: 16px;
    `}
  flex-direction: column;
  display: flex;
  flex: 1;
  overflow: hidden;
  gap: 16px;
`;

export const Root = styled(View)`
  height: 100%;
  width: 100%;
  display: flex;
  overflow: hidden;
  font-family: "inter", sans-serif;
  flex-direction: column-reverse;
  background-color: white;
  position: absolute;

  @media (min-width: ${Breakpoints.M}px) {
    flex-direction: row;
  }
`;

export type NavBarContainerProps = {
  showNavbar: boolean;
};

export const NavBarContainer = styled(View)<NavBarContainerProps>`
  ${(props) => (!props.showNavbar ? "display: none;" : "display: block;")}
  @media (min-width: ${Breakpoints.M}px) {
    height: 100%;
    display: flex;
  }
`;

export const ContentContainer = styled(View)`
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  justify-content: center;
  box-sizing: border-box;
  overflow-y: hidden;
`;

export const InnerContent = styled(View)`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: hidden;
`;

export const AnimatedFooter = styled(View)<{ backgroundColor: string }>`
  display: none;

  @media (min-width: ${Breakpoints.M}px) {
    background-color: ${(props) => props.backgroundColor};
    display: flex;
    margin: 16px;
    width: 120px;
    border-radius: 25px;
    flex-grow: 0;
    transition: flex-grow 0.8s ease;
    align-items: end;
    padding-bottom: 2rem;
    padding-left: 2rem;
    :hover {
      flex-grow: 0.15;
    }
  }
`;
