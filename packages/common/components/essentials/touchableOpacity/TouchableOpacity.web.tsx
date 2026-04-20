import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { ButtonProps } from "../button/ButtonProps";
import * as sc from "./TouchableOpacity.sc";
import React, { PropsWithChildren } from "react";

/*
    TODO: Implement ExternalLink functionality
    export type LinkTarget = "_self" | "_blank";
    disabledStyle
*/

export type TouchableOpacityProps = PropsWithChildren<{
  url?: keyof RootStackParamList | "back";
}> &
  ButtonProps;

export const TouchableOpacity = ({
  url,
  children,
  ...props
}: TouchableOpacityProps) => {
  if (url) {
    return <sc.InternalLink to={url} />;
  } else {
    return (
      <sc.Root {...props} disabled={props.disabled}>
        {children}
      </sc.Root>
    );
  }
};
