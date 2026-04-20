import { NavigationContext } from "@react-navigation/native";
import { StylePropNative } from "@monorepo/common/util/StyleProps";
import React, { FunctionComponent } from "react";
import { Button } from "../button/Button";
import { LinkProps } from "./LinkType";

type LinkPropsWithStyles = LinkProps & StylePropNative;

export const Link: FunctionComponent<LinkProps> = ({
  to,
  params,
  urlParamsId,
  ...props
}: LinkPropsWithStyles) => {
  const navigation = React.useContext(NavigationContext);

  return (
    <Button
      onClick={() => {
        if (to === "back") {
          navigation?.goBack();
        } else if (to === "") {
          // Do nothing
        } else if (to) {
          navigation?.navigate(to.toString(), { params: params });
        }
      }}
      {...props}
    />
  );
};
