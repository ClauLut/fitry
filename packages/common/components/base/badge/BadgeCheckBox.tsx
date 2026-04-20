import * as React from "react";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./BadgeCheckbox.sc";
import { BadgeType } from "@monorepo/common/components/base/badge/BadgeType";
import { CheckBox } from "../form/checkBox/CheckBox";

export type BadgeCheckBoxProps = {
  text: string;
  type: BadgeType;
  checked: boolean;
  setChecked: () => void;
};

export const BadgeCheckBox: React.FunctionComponent<BadgeCheckBoxProps> = ({
  checked,
  setChecked,
  ...props
}: BadgeCheckBoxProps) => {
  const labelText = props.text.replace(" ", "-");

  const handleClick = () => {
    setChecked();
  };
  return (
    <sc.StyledBadge
      type={checked ? props.type : "subtle"}
      text={props.text}
      onClick={handleClick}
    >
      <CheckBox
        setIsChecked={setChecked}
        onChange={() => {}}
        checked={checked}
        labelId={"label-" + labelText}
        label={labelText}
        name={"checkbox" + labelText}
        isInvisible={true}
      />
      <TextFormat type={"badgeTypo"}>{props.text}</TextFormat>
    </sc.StyledBadge>
  );
};
