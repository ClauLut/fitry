import { Select } from "@monorepo/common/components/essentials/select/Select";
import styled, { css } from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import { CARD_STYLES, DROPDOWN_POPUP_STYLES, DROPDOWN_STYLES } from "@monorepo/common/util/Styles";
import { Button } from "@monorepo/common/components/essentials/button/Button";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";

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
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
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
    position: absolute;
    right: 30px;
    transform: ${props => props.open ? "rotate(90deg)" : "rotate(-90deg)"};
    height: 15px;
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

type StyledOptionItemProps = {
    clickable: boolean;
}

export const StyledOptionItem = styled(Button)<StyledOptionItemProps>`
    border: ${CARD_STYLES.border};  
    margin: 0px 15px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    border-radius: 10px;
    align-items: center;
    gap: 1rem;
    background: none;
    &:hover {
        background-color: ${(props) => props.clickable ? Colors.Grey100 : Colors.White};
        ${(props) => props.clickable && "cursor: pointer;"}
    }
`

export const StyledView = styled(View)`
    width: 100%;
`

export const StyledTextFormat = styled(TextFormat)`
    margin: 0;
    line-height: 0px;
`

export const StyledImageCropper = styled(View)`
  width: 22px;
  height: 22px;
  position: relative;
  overflow: hidden;
  border-radius: 50%;
  border: ${"2px solid " + Colors.White};
`;

export const StyledProfileImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: cover;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
`;
