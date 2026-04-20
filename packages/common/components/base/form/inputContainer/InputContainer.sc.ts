import { View } from "@monorepo/common/components/essentials/view/View";
import styled, { css } from "styled-components";
import { ColorCollections, Colors, Themes } from "../../../../util/Colors";
import { TEXT_INPUT_STYLES } from "../../../../util/Styles";
import { InputStyleState } from "../../../../util/Types";
import { Typography } from "../../../../util/Typography";
import { Label } from "../../../essentials/label/Label";
import { TouchableOpacity } from "../../../essentials/touchableOpacity/TouchableOpacity";
import { TextFormat } from "../../textFormat/TextFormat";


type StyledLabelProps = {
    theme: Themes;
    hasContent: boolean;
    state: InputStyleState;
    hidden?: boolean;
}

export const StyledRoot = styled(View)`
  position: relative;
  width: 100%;
`;

export const StyledLabel = styled(Label)<StyledLabelProps>`
  position: absolute;
  z-index: 2;
  display: ${props => props.hidden ? "none" : "flex"};
  flex-direction: row;
  font-family: 'inter', sans-serif;
  font-weight: ${Typography.inputText.fontweight};
  font-size: ${Typography.inputText.fontsize};
  transition: margin-top 0.12s linear, font-size 0.10s linear;
  ${props => (props.hasContent || props.state == "focus" || props.state == "errorFocus") && css`
        font-weight: ${Typography.inputLabel.fontweight};
        font-size: ${Typography.inputLabel.fontsize};
        left: 20px;
        top: -8px;
        background-color: ${Colors.White};
        padding-left: 5px;
        padding-right: 5px;
   `}
    ${(props: StyledLabelProps) => props.state === "error" && css`color: ${Colors.WarningRed};`}
    ${(props: StyledLabelProps) => props.state === "errorFocus" && css`color: ${Colors.WarningRed};`}
    ${(props: StyledLabelProps) => props.state === "focus" && css`color: ${ColorCollections[props.theme]._text};`}
    ${(props: StyledLabelProps) => props.state === "blur" && css`color: ${Colors.Grey400};`}
   ${(props: StyledLabelProps) => !props.hasContent && props.state != "focus" && props.state != "errorFocus" && css`
        margin-top: 16px;
        padding-left: ${TEXT_INPUT_STYLES.paddingLeft};
   `}
`;

export const StyledMandatoryIconContainer = styled(View)`
  margin-top: -5px;
  margin-right: 6px;
`;

type ErrorMessageProps = {
  hideErrorMessage?: boolean;
}
export const StyledTextFormat = styled(TextFormat)`
  margin: 6px;
`;

export const ErrorContainer = styled(View)<ErrorMessageProps>`
  min-height: 32px;
  ${props => !props.hideErrorMessage ? css`display: flex` : css`display: none`}
`;

export const InfoIconContainer = styled(TouchableOpacity)``;
