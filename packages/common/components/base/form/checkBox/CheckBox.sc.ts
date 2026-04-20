import styled, { css } from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { InputField, InputFieldProps } from "@monorepo/common/components/essentials/inputfield/InputField";
import { View } from "@monorepo/common/components/essentials/view/View";

type StyledCheckBoxProps = {
    bgcolor?: string;
} & InputFieldProps;

export const StyledCheckBox = styled(InputField)<StyledCheckBoxProps>`
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  margin-right: 0.5em;
  border: 1px solid ${Colors.Grey200};
  outline: none;
  cursor: pointer;
  ${(props: StyledCheckBoxProps) => props.checked && css`
    background-color: ${props.bgcolor};
    position: relative;
  `}
`;

type StyledRootProps = {
    isInvisible: boolean;
}

export const StyledRoot = styled(View)<StyledRootProps>`
    ${(props) => props.isInvisible ? "display: none;" : "display: flex;"}
    flex-direction: row;
    align-items: center;
    text-align: center;
    position: relative;
`;

export const StyledIcon = styled(Icon)`
    position: absolute;
    cursor: pointer;
    top: 6px;
    left: 7px;
`

export const StyledMandatoryIconContainer = styled(View)`
  margin-top: -15px;
  margin-right: 6px;
`;

