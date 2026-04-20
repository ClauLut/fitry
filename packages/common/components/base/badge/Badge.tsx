import * as React from "react";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./Badge.sc";
import { Colors } from "../../../util/Colors";
import { BadgeCollection, BadgeProps } from "./BadgeType";

export const Badge: React.FunctionComponent<BadgeProps> = (
  props: BadgeProps
) => {
  return (
    <>
      {!props.isSmall && (
        <sc.StyledBadge {...props}>
          <TextFormat type={"badgeTypo"}>{props.text}</TextFormat>
        </sc.StyledBadge>
      )}
      {props.isSmall && (
        <sc.StyledNumberContainer>
          <sc.StyledContainer color={BadgeCollection[props.type]}>
            <TextFormat marginBlock={0} customColor={Colors.White}>
              {props.text}
            </TextFormat>
          </sc.StyledContainer>
        </sc.StyledNumberContainer>
      )}
    </>
  );
};
