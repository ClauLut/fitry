import { ImageProps } from "@monorepo/common/components/essentials/image/ImageProps";
import * as React from "react";
import { ColorType } from "../../../util/Colors";
import { Icon } from "../../essentials/icon/Icon";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./ProfileImage.sc";

export type ProfileImageProps = {
  size: "sm" | "md";
  active?: boolean;
  label?: string;
  bgColor?: ColorType;
} & ImageProps;

export const ProfileImage: React.FunctionComponent<ProfileImageProps> = (
  props: ProfileImageProps
) => {
  return (
    <sc.StyledContainer>
      <sc.StyledImageCropper size={props.size} user_role={props.label}>
        <sc.StyledProfileImage {...props} />
      </sc.StyledImageCropper>
      {props.label && props.size != "sm" && (
        <sc.StyledLabel user_role={props.label}>
          <TextFormat type={"badgeTypo"}>{props.label}</TextFormat>
        </sc.StyledLabel>
      )}
      {props.active && (
        <sc.StyledActiveStatusContainer
          size={props.size}
          bgColor={props.bgColor}
        >
          <Icon type="dumbbellWhite" size={"xs"} />
          {/*TODO: add funcitonality to fill icon with white*/}
        </sc.StyledActiveStatusContainer>
      )}
    </sc.StyledContainer>
  );
};
