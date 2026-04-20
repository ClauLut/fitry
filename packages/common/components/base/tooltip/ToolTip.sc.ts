import styled, { css } from "styled-components";
import { Colors, ColorType } from "../../../util/Colors";
import { IconButtonSize, IconButtonSizes } from "../../../util/Sizes";
import { Button } from "@monorepo/common/components/essentials/button/Button";
import { BORDER_THIN_STYLES, CARD_STYLES } from "../../../util/Styles";
import { View } from "@monorepo/common/components/essentials/view/View";

type ContainerProps = {
  size: IconButtonSize;
  type: "primary" | "secondary";
  bgColor?: ColorType;
};

export const StyledIconButtonContainer = styled(Button)<ContainerProps>`
  ${(props: ContainerProps) =>
    props.type === "secondary"
      ? css`
          border: ${BORDER_THIN_STYLES};
          background-color: ${Colors.White};
          border-radius: 25px;
        `
      : css`
          border: 1px solid
            ${props.bgColor ? Colors[props.bgColor] : Colors.White};
          border-radius: 25px;
          background-color: ${props.bgColor
            ? Colors[props.bgColor]
            : Colors.White};
        `}
  width: ${(props) => IconButtonSizes[props.size].width};
  height: ${(props) => IconButtonSizes[props.size].height};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`;

export const PopupContainer = styled(View)`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  padding: 20px;
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  z-index: 5;
  background-color: ${Colors.White};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
`;

export const TooltipContainer = styled(View)`
  display: flex;
  align-self: flex-end;
`;
