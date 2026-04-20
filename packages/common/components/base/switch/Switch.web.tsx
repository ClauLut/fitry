import * as React from "react";
import ReactSwitch from "react-switch";
import { Colors } from "@monorepo/common/util/Colors";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./Switch.sc";

export interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  text?: string;
}

export const Switch: React.FunctionComponent<
  SwitchProps & React.HTMLAttributes<HTMLDivElement>
> = ({ className, value, onValueChange, text }) => {
  return (
    <div className={className}>
      <sc.StyledView>
        <ReactSwitch
          checked={value}
          onChange={onValueChange}
          onColor={Colors.Green500}
          onHandleColor={Colors.Grey100}
          offColor={Colors.Grey400}
          offHandleColor={Colors.Grey100}
          size={100}
          handleDiameter={22}
          uncheckedIcon={false}
          checkedIcon={false}
          activeBoxShadow="0px 0px 1px 4px rgba(0, 0, 0, 0.2)"
          height={16}
          width={38}
        />
        {text && <TextFormat>{text}</TextFormat>}
      </sc.StyledView>
    </div>
  );
};
