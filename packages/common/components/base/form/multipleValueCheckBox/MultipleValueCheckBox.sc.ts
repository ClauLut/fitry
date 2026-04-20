import { Select } from "@monorepo/common/components/essentials/select/Select";
import styled, { css } from "styled-components";
import { Colors } from "../../../../util/Colors";
import { DROPDOWN_POPUP_STYLES, DROPDOWN_STYLES } from "../../../../util/Styles";
import { Button } from "../../../essentials/button/Button";
import { Icon } from "../../../essentials/icon/Icon";
import { View } from "../../../essentials/view/View";

type StyledDropDownProps = {
    borderFocusColor: string;
    hasError?: boolean;
    isOpen?: boolean;
    customWidth?: string;
}
export const StyledDropDown = styled(View)<StyledDropDownProps>`
    box-sizing: border-box;
    ${DROPDOWN_STYLES}
    ${props => !props.isOpen && css`border-radius: 30px;`}
    outline: none;
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    justify-content: start;
    gap: 5px;
    align-items: center;
    position: relative;
    min-height: 48px;
    ${props => props.hasError && css`
        border-color: ${Colors.WarningRed};
    `}
    &:focus {
        border-color: ${props => !props.hasError ? props.borderFocusColor: Colors.WarningRed};
    }
    width: ${props => props.customWidth ? props.customWidth : "100%"};
    @media (min-width: 520px) {
        width: ${props => props.customWidth ? props.customWidth : "100%"};
    }
    @media (max-width: 800px) {
        width:  ${props => props.customWidth ? props.customWidth : "100%"};
    }
`;

export const StyledSelect = styled(Select)`
  display: none;
`;


type StyledArrowIconProps = {
    open?: boolean;
}

export const StyledArrowIcon = styled(Icon)<StyledArrowIconProps>`
    transform: ${props => props.open ? "rotate(90deg)" : "rotate(-90deg)"};
    height: 15px;
    position: absolute;
    right: 30px;
`;

type StyledPopupProps = {
    customWidth?: string;
}
export const StyledPopup = styled(View)<StyledPopupProps>`
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding-top: 15px;
    padding-bottom: 15px;
    height: min-content;
    max-height: 300px;
    overflow-y: scroll;
    position: absolute;
    ${DROPDOWN_POPUP_STYLES}
    width: ${props => props.customWidth ? props.customWidth : "100%"};
    @media (min-width: 520px) {
        width: ${props => props.customWidth ? props.customWidth : "100%"};
    }
    @media (max-width: 800px) {
        width:  ${props => props.customWidth ? props.customWidth : "100%"};
    }
`;

export const StyledOptionItem = styled(Button)`
    background-color: ${Colors.Grey100};
    margin: 0px 15px;
    border: none;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: start;
    border-radius: 10px;
    height: 44px;
    &:hover {
        cursor: pointer;
    }
`

export const StyledView = styled(View)`
    width: 100%;
`