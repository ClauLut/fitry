import { TextProps } from "@monorepo/common/components/essentials/text/Text";
import * as React from "react";
import { PropsWithChildren } from "react";
import { Typography, TypographyTypes } from "../../../util/Typography";
import * as sc from "./TextFormat.sc";

export type TextFormatProps = PropsWithChildren<{
  type?: TypographyTypes;
  customColor?: string;
  marginBlock?: number;
}> &
  TextProps;

export const TextFormat: React.FunctionComponent<TextFormatProps> = ({
  children,
  type,
  customColor,
  marginBlock,
  ...props
}) => {
  const currentType = type || "body1Regular";
  return (
    <sc.StyledText
      type={Typography[currentType].type}
      fontsize={Typography[currentType].fontsize}
      fontsizeWeb={Typography[currentType].fontsizeWeb}
      fontweight={Typography[currentType].fontweight}
      marginBlock={marginBlock}
      texttransform={Typography[currentType].texttransform}
      letterspacing={Typography[currentType].letterspacing}
      color={customColor ?? Typography[currentType].color}
      opacity={Typography[currentType].opacity}
      textFormat={Typography[currentType].type}
      textDecoration={Typography[currentType].textDecoration}
      {...props}
    >
      {children}
    </sc.StyledText>
  );
};
