import * as React from "react";
import * as sc from "./PrimaryButton.sc";
import { PrimaryButtonType } from "./PrimaryButtonType";

export const PrimaryButton: React.FunctionComponent<PrimaryButtonType> = ({
  text,
  type,
  theme,
  size,
  disabled,
  ...props
}: PrimaryButtonType) => {
  return (
    <sc.StyledButton
      type={disabled ? "disabled" : type}
      text={text}
      theme={theme}
      size={size}
      disabled={disabled}
      {...props}
    />
  );
};
