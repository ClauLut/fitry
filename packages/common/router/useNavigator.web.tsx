import { useNavigate, useParams } from "react-router-dom";
import { Screens } from "./NavigationRouterType";
import { RootStackParamList } from "./RootStackParamList";

export const useNavigator = () => {
  const reactNavigate = useNavigate();

  const navigate = (to: keyof RootStackParamList, params?: Object) => {
    const currentScreen = Screens.find((screen) => screen.name === to);
    const title = currentScreen?.name;
    const url = currentScreen?.path ?? "";
    const state = params ?? window.history.state;
    window.history.pushState(state, title ?? "", url);
    reactNavigate(url, { replace: true, state: { ...params } });
  };

  const navigateBack = () => {
    reactNavigate(-1);
  };

  const navigateWithUrlParams = (
    to: keyof RootStackParamList,
    urlParamId: string,
    params?: Object
  ) => {
    //if url has id, f.e channel/:id --> channel/2
    const currentScreen = Screens.find((screen) => screen.name === to);
    const title = currentScreen?.name;
    const withoutParam = currentScreen?.path.substring(
      0,
      currentScreen?.path.indexOf(":")
    );
    const url = withoutParam + urlParamId ?? "";
    const state = params ?? window.history.state;
    window.history.pushState(state, title ?? "", url);
    reactNavigate(url, { replace: true, state: { ...params } });
  };

  const useUrlParams = () => {
    return useParams();
  };

  return {
    navigate,
    navigateBack,
    navigateWithUrlParams,
    useUrlParams,
  };
};
