import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";

export const useNavigator = () => {
  const navigate = (to: keyof RootStackParamList, params?: Object) => {};

  const navigateBack = () => {};

  const navigateWithUrlParams = (
    to: keyof RootStackParamList,
    urlParamId: string,
    params?: Object
  ) => {
    //if url has id, f.e channel/:id --> channel/2
  };

  const useUrlParams = () => {
    return { id: undefined };
  };

  return {
    navigate,
    navigateBack,
    navigateWithUrlParams,
    useUrlParams,
  };
};
