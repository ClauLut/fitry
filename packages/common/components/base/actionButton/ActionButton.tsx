import * as React from "react";
import { ColorType } from "@monorepo/common/util/Colors";
import { IconType } from "@monorepo/common/util/Icons";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./ActionButton.sc";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";

import { Link } from "@monorepo/common/components/essentials/link/Link";
import { IconButtonSize } from "@monorepo/common/util/Sizes";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";

export type ActionMenuItem = {
  label: string;
  linkProps?: {
    linkTo: keyof RootStackParamList;
    params?: Object;
  };
  onClick?: () => void;
  actionIcon?: IconType;
};
export type ActionButtonProps = {
  type: "primary" | "secondary";
  numOptions: number;
  options: ActionMenuItem[];
  icon: IconType;
  size?: IconButtonSize;
  bgColorIcon: ColorType;
};

export const ActionButton: React.FunctionComponent<ActionButtonProps> = ({
  type,
  numOptions,
  options,
  icon,
  size,
  bgColorIcon,
}: ActionButtonProps) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const actionRef = React.useRef();
  const buttonRef = React.useRef();

  useOutsideClick(actionRef, [() => setIsDropdownOpen(false)], [buttonRef]);

  const handleIconButtonClick = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleOptionClick = (callFunction: () => void) => {
    callFunction();
    setIsDropdownOpen(false);
  };

  const renderOptions = () => {
    return options.map((option, index) => (
      <sc.StyledOptionItem
        key={index}
        onClick={() => option.onClick && handleOptionClick(option.onClick)}
      >
        {option.actionIcon && <Icon type={option.actionIcon} size="sm" />}
        {option.linkProps && (
          <Link
            to={option.linkProps.linkTo as keyof RootStackParamList}
            params={option.linkProps.params}
            withATag
          >
            <TextFormat type={"smallRegular"}>{option.label}</TextFormat>
          </Link>
        )}
        {!option.linkProps && (
          <TextFormat type={"smallRegular"}>{option.label}</TextFormat>
        )}
      </sc.StyledOptionItem>
    ));
  };

  return (
    <sc.StyledRoot>
      <sc.StyledIconButton
        icon={icon}
        type={type}
        size={size ?? "base"}
        bgColor={bgColorIcon}
        onClick={handleIconButtonClick}
        ref={buttonRef}
      />
      {isDropdownOpen && (
        <sc.StyledDropdown ref={actionRef} numOptions={numOptions}>
          {renderOptions()}
        </sc.StyledDropdown>
      )}
    </sc.StyledRoot>
  );
};
