import "@fontsource/inter";
import { ScrollView } from "@monorepo/common/components/base/scrollview/ScrollView";
import { NavBar } from "@monorepo/common/components/layout/navigation/navBar/NavBar";
import {
  Screens,
  TabScreens,
} from "@monorepo/common/router/NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import * as React from "react";
import { useClient } from "react-supabase";
import * as sc from "./Master.sc";

export const Master: React.FunctionComponent<{
  screenColor: string;
  showNavbar: boolean;
  isSplashScreen?: boolean;
}> = ({ children, screenColor, showNavbar, isSplashScreen }) => {
  const [activeRoute, setActiveRoute] =
    React.useState<keyof RootStackParamList>("Training");
  const client = useClient();
  const [user, setUser] = React.useState(false);
  const [navbarShown, setShowNavbar] = React.useState(showNavbar ?? false);

  const updateAuth = () => {
    client.auth.getUser().then((res) => {
      if (res.data.user != null) {
        setUser(true);
      } else {
        setUser(false);
      }
    });
  };
  const updateActiveRoute = () => {
    const location = window.location.pathname;
    const currentScreen = Screens.find((screen) => screen.path == location);
    if (currentScreen?.tab) {
      setActiveRoute(currentScreen.tab);
    } else {
      setActiveRoute("Training");
    }
  };

  React.useEffect(() => {
    updateActiveRoute();
  }, []);

  React.useEffect(() => {
    updateAuth();
    client.auth.onAuthStateChange(() => {
      updateAuth();
      updateActiveRoute();
    });
  }, []);

  React.useEffect(() => {
    setShowNavbar(showNavbar);
  }, [showNavbar]);

  React.useEffect(() => {
    if (user && showNavbar) {
      setShowNavbar(true);
    } else if (!user) {
      setShowNavbar(false);
    }
  }, [user]);

  return (
    <sc.Root>
      {user && !isSplashScreen && (
        <sc.NavBarContainer showNavbar={navbarShown}>
          <NavBar
            screens={TabScreens}
            activeRoute={activeRoute}
            setActiveRoute={setActiveRoute}
          />
        </sc.NavBarContainer>
      )}
      <sc.ContentContainer>
        <sc.InnerContent>
          <sc.InnerRoot>
            <sc.InnerContainer isPadding={!isSplashScreen}>
              <ScrollView>{children}</ScrollView>
            </sc.InnerContainer>
          </sc.InnerRoot>
        </sc.InnerContent>
      </sc.ContentContainer>
      {/*<sc.AnimatedFooter backgroundColor={screenColor}>
        <sc.StyledLink to={to}>
          <TextFormat customLineHeight={"0rem"} type="smallRegular">
            Imprint
          </TextFormat>
        </sc.StyledLink>
      </sc.AnimatedFooter>*/}
    </sc.Root>
  );
};
