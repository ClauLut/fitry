import * as React from "react";
import styled from "styled-components";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "@monorepo/common/components/essentials/view/View";
import { TabScreen } from "@monorepo/common/router/NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { useTranslation } from "react-i18next";

const StyledDiv = styled(View)`
  background-color: cyan;
  width: 100%;
  font-weight: bold;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
`;

const StyledLink = styled(Link)`
  border-radius: 15px;
  background-color: pink;
  border: none;
  padding: 5px;
`;

export type NavBarProps = {
  screens: TabScreen[];
  activeRoute: keyof RootStackParamList;
  setActiveRoute: React.Dispatch<
    React.SetStateAction<keyof RootStackParamList>
  >;
};

export const NavBar: React.FunctionComponent<NavBarProps> = () => {
  const { t } = useTranslation();
  return (
    <StyledDiv>
      <StyledLink to={"Chat"} text={t("main.navigation.Chat") ?? "Chat"} />
      <StyledLink
        to={"Community"}
        text={t("main.navigation.Community") ?? "Community"}
      />
      <StyledLink
        to={"Profile"}
        text={t("main.navigation.Profile") ?? "Profile"}
      />
      <StyledLink
        to={"Training"}
        text={t("main.navigation.Training") ?? "Training"}
      />
    </StyledDiv>
  );
};
