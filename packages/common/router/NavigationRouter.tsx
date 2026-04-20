/* eslint-disable prettier/prettier */
import React, { FunctionComponent } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationRouterProps, Screens } from "./NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { ScreenComponents } from "@monorepo/common/router/RouteComponentMapping";
const RootStack = createStackNavigator<RootStackParamList>();

export const NavigationRouter: FunctionComponent<NavigationRouterProps> = ({
  initialRouteName,
}: NavigationRouterProps) => {
  //const navigation = React.useContext(NavigationContext);
  //const goBack = navigation?.goBack;
  //const navigate = navigation?.navigate;
  return (
    <NavigationContainer>
      {/* @ts-ignore*/}
      <RootStack.Navigator initialRouteName={initialRouteName}>
        {Screens.map((route, index) => {
          const currentComponent = ScreenComponents.find(
            (screen) => screen.name === route.name
          )?.componentNative;
          return (
            <RootStack.Screen
              key={index}
              options={{ headerShown: false }}
              name={route.name}
            >
              {() => <SafeAreaView>{currentComponent}</SafeAreaView>}
            </RootStack.Screen>
          );
        })}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};
