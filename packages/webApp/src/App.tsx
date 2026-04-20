import React, { Component, Suspense, useEffect } from "react";
import { View } from "@monorepo/common/components/essentials/view/View";
import { NavigationRouter } from "@monorepo/common/router/NavigationRouter";
import styled from "styled-components";
import { Provider } from "react-supabase";
import { supabase } from "./supabaseClient";
import "@fontsource/inter";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";

const StyledView = styled(View)`
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: "inter", sans-serif;
`;

const LandingPlaceholder = () => {
  return (
    <StyledView>
      <TextFormat type={"body1Regular"}>Coming soon....</TextFormat>
    </StyledView>
  );
};

/*class App extends Component {
  render() {
    return (
      <Provider value={supabase}>
        {supabaseUrl}
        <NavigationRouter initialRouteName="Training"/>
      </Provider>
    )
  }
}*/

const App = () => {
  return (
    <Suspense fallback="...Loading">
      <Provider value={supabase}>
        <NavigationRouter initialRouteName="SplashScreen" />
      </Provider>
    </Suspense>
  );
};

export default App;
