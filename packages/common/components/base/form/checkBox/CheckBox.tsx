import { InputElementProps } from "@monorepo/common/util/Types";
import * as React from "react";
import { ColorType, Colors, Theme, Themes } from "@monorepo/common/util/Colors";
import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { Label } from "@monorepo/common/components/essentials/label/Label";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./CheckBox.sc";
import { MandatoryIcon } from "../inputContainer/MandatoryIcon";

export type CheckBoxProps = {
  theme?: Themes;
  setIsChecked: (val: boolean) => void;
  onChange: (newVal: string) => void;
  value?: string;
  isInvisible?: boolean;
  required?: boolean | false;
  color?: ColorType;
} & InputFieldPropsRaw &
  InputElementProps;

export const CheckBox: React.FunctionComponent<CheckBoxProps> = ({
  theme,
  checked,
  setIsChecked,
  isInvisible,
  required,
  ...props
}: CheckBoxProps) => {
  return (
    <sc.StyledRoot isInvisible={isInvisible ?? false}>
      <sc.StyledCheckBox
        bgcolor={
          theme && theme != "lila"
            ? Theme[theme].primary.bgColor
            : Colors.Lila300
        }
        {...props}
        onChange={() => {}}
        type={"checkbox"}
        checked={checked}
        onClick={() => setIsChecked(!checked)}
        id={"checkbox-container" + props.id}
      />
      {checked && (
        <sc.StyledIcon
          type="checkWhite"
          size="xs"
          onClick={() => setIsChecked(!checked)}
        />
      )}

      {required && (
        <sc.StyledMandatoryIconContainer>
          <MandatoryIcon fill={Colors.Grey400} />
        </sc.StyledMandatoryIconContainer>
      )}

      <Label forId={props.name} id={"label-checkbox-" + props.name}>
        <TextFormat type="smallRegular">{props.label}</TextFormat>
      </Label>
    </sc.StyledRoot>
  );
};
