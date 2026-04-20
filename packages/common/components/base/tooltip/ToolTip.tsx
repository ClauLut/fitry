import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { ButtonProps } from "@monorepo/common/components/essentials/button/ButtonProps";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { ColorType } from "@monorepo/common/util/Colors";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { IconButtonSize } from "@monorepo/common/util/Sizes";
import * as React from "react";
import { Button } from "../../essentials/button/Button";
import * as sc from "./ToolTip.sc";

export type ToolTipProps = React.PropsWithChildren<{
  show: boolean;
  onOutsideclick: () => void;
  onClick: () => void;
  size: IconButtonSize;
  type: "primary" | "secondary";
  bgColor?: ColorType;
}> &
  ButtonProps;

export const ToolTip: React.FunctionComponent<ToolTipProps> = ({
  onOutsideclick,
  show,
  children,
  size,
  type,
  bgColor,
  onClick,
  ...props
}) => {
  const popUpRef = React.useRef();
  useOutsideClick(popUpRef, [onOutsideclick]);

  return (
    <sc.TooltipContainer ref={popUpRef} {...props}>
      <IconButton
        icon={"info"}
        size={"sm"}
        type={"primary"}
        onClick={onClick}
      />

      {show && <sc.PopupContainer>{children}</sc.PopupContainer>}
    </sc.TooltipContainer>
  );
};
