import { View } from "@monorepo/common/components/essentials/view/View";
import styled, { css } from "styled-components";
import { Theme } from "../../../util/Colors";
import { ButtonSizes } from "../../../util/Sizes";
import { Typography } from "../../../util/Typography";
import { Button } from "../../essentials/button/Button";
import { PrimaryButtonType } from "./PrimaryButtonType";

export const StyledButton = styled(Button)<PrimaryButtonType>`
  background-color: ${(props: PrimaryButtonType) =>
    Theme[props.theme][props.type].bgColor};
  ${props => !props.disabled && css`cursor: pointer;`}
  width: ${(props: PrimaryButtonType) => ButtonSizes[props.size].width};
  padding-left: 1rem;
  padding-right: 1rem;
  height: ${(props) => ButtonSizes[props.size].height};
  border-radius: 35px;
  border-color: ${(props: PrimaryButtonType) =>
    Theme[props.theme][props.type].borderColor};
  color: ${(props: PrimaryButtonType) =>
    Theme[props.theme][props.type].textColor};
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "inter", sans serif;
  font-size: ${Typography.buttonTypo.fontsize};
  font-weight: ${Typography.buttonTypo.fontweight};
  line-height: ${Typography.buttonTypo.lineheight};
  text-transform: ${Typography.buttonTypo.texttransform};
  letter-spacing: ${Typography.buttonTypo.letterspacing};
  @media (min-width: 520px) {
    max-width: 70vw;
  }
`;

export const StyledButtonContainer = styled(View)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;
