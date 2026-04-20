import { TabItem } from "@monorepo/common/components/layout/navigation/tabItem/TabItem";
import {
  Screens,
  TabScreen,
} from "@monorepo/common/router/NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import * as React from "react";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import * as sc from "./NavBar.sc";

export type NavBarPropsWeb = {
  screens: TabScreen[];
  activeRoute: keyof RootStackParamList;
  setActiveRoute: React.Dispatch<
    React.SetStateAction<keyof RootStackParamList>
  >;
};

export const NavBar: React.FunctionComponent<NavBarPropsWeb> = ({
  screens,
  activeRoute,
  setActiveRoute,
}) => {
  const { navigate } = useNavigator();

  const handleClick = (route: keyof RootStackParamList) => {
    setActiveRoute(route);
    const screen = Screens.find((screen) => screen.name === route);
    if (screen) {
      navigate(route, { replace: true });
    }
  };

  return (
    <sc.BackgroundContainer>
      <sc.StyledButton onClick={() => handleClick("Training")}>
        <sc.StyledImage src={ImageDefinitions["logoTextRight"]} alt="logo" />
      </sc.StyledButton>
      <sc.TabList>
        {screens.map((screen, index) => {
          return (
            <TabItem
              onClick={handleClick}
              key={index}
              screen={screen}
              activeRoute={activeRoute}
            />
          );
        })}
      </sc.TabList>
    </sc.BackgroundContainer>
  );
};
