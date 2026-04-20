import styled, { css } from "styled-components";
import { Colors } from "../../../../util/Colors";
import { InputFieldWidthDefinition } from "../../../../util/Sizes";
import { TEXT_AREA_STYLES } from "../../../../util/Styles";
import { InputField } from "../../../essentials/inputfield/InputField";

type StyledTextAreaProps = {
    borderFocusColor: string;
    hasError?: boolean;
    customWidth?: string;
}
export const StyledTextArea = styled(InputField)<StyledTextAreaProps>`
    box-sizing: border-box;
    ${TEXT_AREA_STYLES}
    width: ${props => props.customWidth ? props.customWidth : "100%"};
    resize: none;
    outline: none;
    ${props => props.hasError && css`
        border-color: ${Colors.WarningRed};
    `}
    &:focus {
        border-color: ${props => !props.hasError ? props.borderFocusColor: Colors.WarningRed};
    }
`;