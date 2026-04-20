import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Button } from "@monorepo/common/components/essentials/button/Button";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { Select } from "@monorepo/common/components/essentials/select/Select";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { TRAINING_OVERVIEW_CONTAINER } from "@monorepo/common/util/Styles";
import styled from "styled-components";
import { TextField } from "../../base/form/textField/TextField";

export const StyledSelect = styled(Select)`
  display: none;
`;

export const StyledRoot = styled(View)`
  ${TRAINING_OVERVIEW_CONTAINER}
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



export const StyledOptionItem = styled(Button)`
    border: none;  
    margin: 0px 15px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    border-radius: 10px;
    align-items: center;
    gap: 1rem;
    background: none;
    width: 100%;
    background-color: ${Colors.Grey100};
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

export const StyledUsersContainer = styled(View)`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  align-items: center;
`;

export const TabContainer = styled(View)`
    margin-top: 20px;
`;  

export const StyledTextFieldContainer = styled(View)`
  position: relative;
`

export const StyledTextField = styled(TextField)`
  padding-right: 80px;
`

export const StyledSearchButton = styled(IconButton)`
  position: absolute;
  top: 12px;
  right: 8px;
`

export const StyledCloseButton = styled(IconButton)`
  position: absolute;
  top: 12px;
  right: 45px;
`

export const StyledNoMoreUsers = styled(TextFormat)`
  text-align: center; 
`