import React, { useEffect } from "react";
import { RedirectRouteProps } from "./RedirectRouteType";
import { NavigationContext } from "@react-navigation/native";

export const RedirectRoute = ({ to, params }: RedirectRouteProps) => {
  const navigation = React.useContext(NavigationContext);

  useEffect(() => {
    //@ts-ignore
    navigation?.navigate(to, params);
  });

  return <></>;
};
