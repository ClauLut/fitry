import React, { useEffect } from "react";
import { RedirectRouteProps } from "./RedirectRouteType";
import { useNavigator } from "./useNavigator";

export const RedirectRoute = ({
  to,
  params,
  urlParamsId,
}: RedirectRouteProps) => {
  const navigation = useNavigator();
  useEffect(() => {
    if (urlParamsId) {
      navigation?.navigateWithUrlParams(to, urlParamsId, params);
    } else {
      navigation?.navigate(to, params);
    }
  }, []);
  return (
    <>
      {/*        <Navigate to={Screens.find((screen) => screen.name === to)?.path ?? ""} state={params}/>*/}{" "}
    </>
  );
};
