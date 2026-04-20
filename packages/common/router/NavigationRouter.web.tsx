import * as React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Master } from "../components/layout/master/Master";
import { Colors } from "../util/Colors";
import {
  NavigationRouterProps,
  Screens,
  TabScreens,
} from "./NavigationRouterType";
import { RootStackParamList } from "./RootStackParamList";
import { ScreenComponents } from "./RouteComponentMapping";

export const isSplashScreen = (
  currentName: keyof RootStackParamList | undefined
) => {
  if (
    currentName == "SplashScreen" ||
    currentName == "SplashScreenCommercialCommunity" ||
    currentName == "SplashScreenCommercialTraining"
  ) {
    return true;
  } else {
    return false;
  }
};
export const NavigationRouter: React.FunctionComponent<
  NavigationRouterProps
> = ({ initialRouteName }: NavigationRouterProps) => {
  return (
    //@ts-ignore
    <BrowserRouter>
      <Routes>
        {Screens.map((route) => {
          const screenColor = TabScreens.find(
            (screen) => screen.name == route.name
          );
          const currentScreen = ScreenComponents.find(
            (screen) => screen.name === route.name
          );
          const currentComponent = currentScreen?.component;

          return (
            <>
              <Route
                key={route.name + "-key"}
                path={route.path}
                element={
                  <Master
                    key={route.name + "-key-master"}
                    screenColor={
                      screenColor?.colorCollection._background ?? Colors.Lila300
                    }
                    showNavbar={screenColor ? true : false}
                    isSplashScreen={isSplashScreen(currentScreen?.name)}
                  >
                    {currentComponent}
                  </Master>
                }
              />
              {route.name === initialRouteName && (
                <Route
                  key={route.name + "-key-initial"}
                  path={"/"}
                  element={
                    <Master
                      key={route.name + "-key-initial-master"}
                      screenColor={
                        screenColor?.colorCollection._background ??
                        Colors.Lila300
                      }
                      showNavbar={screenColor ? true : false}
                      isSplashScreen={isSplashScreen(currentScreen?.name)}
                    >
                      {currentComponent}
                    </Master>
                  }
                />
              )}
            </>
          );
        })}
      </Routes>
    </BrowserRouter>
  );
};
