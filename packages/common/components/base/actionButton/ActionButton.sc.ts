import { CARD_STYLES } from "@monorepo/common/util/Styles";
import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import { View } from "@monorepo/common/components/essentials/view/View";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";

export const StyledRoot = styled(View)`
  display: flex;
  flex-direction: column;
  text-align: center;
  position: relative;
  align-items: end;
  z-index: 100;
`;

export type StyledDropdownProps = {
  numOptions: number;
};

export const StyledDropdown = styled(View)<StyledDropdownProps>`
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: ${Colors.White};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  width: 10rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem;
  gap: 0.5rem;
  z-index: 1;
`;

export const StyledIconButton = styled(IconButton)`
  z-index: 2;
`;

export const StyledOptionItem = styled(View)`
  width: 8rem;
  height: 3rem;
  display: flex;
  flex-direction: row;
  justify-content: start;
  gap: 16px;
  align-items: center;
  padding-left: 1.5rem;
    text-align: start;
  &:hover {
    background-color: ${Colors.Grey100};
    border-radius: ${CARD_STYLES.borderRadius};
    cursor: pointer;
  }
`;
