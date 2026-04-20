import { PropsWithChildren } from "react";
import { RootStackParamList } from "../../../router/RootStackParamList";
import { IconType } from "../../../util/Icons";

export type LinkProps = PropsWithChildren<{
  to?: keyof RootStackParamList | "back" | "";
  text?: string;
  icon?: IconType;
  params?: Object;
  withATag?: boolean;
  urlParamsId?: string;
}>;
