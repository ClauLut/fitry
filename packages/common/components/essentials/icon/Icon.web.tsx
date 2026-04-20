import React from "react";
import { iconToPath } from "../../../util/Icons";
import styled, { css } from "styled-components";
import { IconSize, IconSizes } from "../../../util/Sizes";
import { IconType } from "../../../util/Icons";
import { StylePropWeb } from "../../../util/StyleProps";

export type IconProps = {
  type: IconType;
  size?: IconSize;
  onClick?: () => void;
} & StylePropWeb;

type ImageProps = {
  size?: IconSize;
};

export const StyledIcon = styled.img<ImageProps>`
  ${(props) =>
    props.size &&
    css`
      width: ${IconSizes[props.size].width};
    `}
`;

export const Icon = ({ type, className, size, ...props }: IconProps) => {
  const path = iconToPath(type);
  return (
    <StyledIcon
      size={size}
      className={className}
      src={path}
      onClick={props.onClick}
      alt={type}
    />
  );
};
