import * as React from "react";
import { RootStackParamList } from "../../../router/RootStackParamList";
import { ButtonProps } from "../button/ButtonProps";

export type LinkTarget = "_self" | "_blank";

export type TouchableOpacityProps = React.PropsWithChildren<{
  url?: keyof RootStackParamList | "back";
}> &
  ButtonProps;

const TouchableOpacity: React.FunctionComponent<
  TouchableOpacityProps
> = ({}) => {
  return <></>;
};

export { TouchableOpacity };
