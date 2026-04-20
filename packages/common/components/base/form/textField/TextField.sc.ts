import { Colors } from "@monorepo/common//util/Colors";
import { TEXT_INPUT_STYLES } from "@monorepo/common//util/Styles";
import { InputField } from "@monorepo/common/components/essentials/inputfield/InputField";
import { View } from "@monorepo/common/components/essentials/view/View";
import styled, { css } from "styled-components";

type StyledTextFieldProps = {
    borderFocusColor: string;
    hasError?: boolean;
    customWidth?: string;
}
export const StyledTextField = styled(InputField)<StyledTextFieldProps>`
    box-sizing: border-box;
    ${TEXT_INPUT_STYLES}
    width: ${props => props.customWidth ? props.customWidth : "100%"};
    outline: none;
    ${props => props.hasError && css`
        border-color: ${Colors.WarningRed};
    `}
    &:focus {
        border-color: ${props => !props.hasError ? props.borderFocusColor: Colors.WarningRed};
    }
`;

export const InfoErrorContainer = styled(View)`
    display: flex;
    flex-direction: row;
    background-color: green;
`;
