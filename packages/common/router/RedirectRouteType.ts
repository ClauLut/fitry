import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";

export type RedirectRouteProps = {
    to: keyof RootStackParamList;
    params?: Object
    urlParamsId?: string;
}