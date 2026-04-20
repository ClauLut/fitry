import * as React from "react";
import { Colors } from "../../../util/Colors";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./Tag.sc";

export type TagProps = {
  label: string;
  value: string;
  onClose?: () => void;
  closeable?: boolean;
  bgColor: string;
};

export const Tag: React.FunctionComponent<TagProps> = ({
  label,
  bgColor,
  onClose,
  closeable,
}: TagProps) => {
  return (
    <sc.StyledTagContainer bgColor={bgColor} closeable={closeable ?? false}>
      <TextFormat type={"smallBold"} customColor={Colors.White}>
        {label}
      </TextFormat>
      {closeable && (
        <sc.StyledIconContainer onClick={onClose} id={"close-button-" + label}>
          <sc.StyledIcon type="closeWhite" />
        </sc.StyledIconContainer>
      )}
    </sc.StyledTagContainer>
  );
};
