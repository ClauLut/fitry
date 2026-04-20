import styled, { css } from "styled-components";
import { Colors } from "../../../../util/Colors";
import { NUMBER_INPUT_STYLES } from "../../../../util/Styles";
import { InputField } from "../../../essentials/inputfield/InputField";

type StyledNumberFieldProps = {
  borderFocusColor: string;
  hasError?: boolean;
};
export const StyledNumberField = styled(InputField)<StyledNumberFieldProps>`
  ${NUMBER_INPUT_STYLES}
  outline: none;
  -webkit-appearance: none;
  -moz-appearance: textfield;
  ${(props) =>
    props.hasError &&
    css`
      border-color: ${Colors.WarningRed};
    `}
  &:focus {
    border-color: ${(props) =>
      !props.hasError ? props.borderFocusColor : Colors.WarningRed};
  }
  &::placeholder {
    opacity: 30%;
  }
  @media (max-width: 430px) {
      width: 2.3rem;
  }
`;
