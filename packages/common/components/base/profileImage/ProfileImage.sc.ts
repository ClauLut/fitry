import { Image } from "@monorepo/common/components/essentials/image/Image";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors, ColorType } from "@monorepo/common/util/Colors";
import { BORDER_RADIUS_CONTAINER } from "@monorepo/common/util/Styles";
import styled from "styled-components";

type StyledImageCropperProps = {
  size: "md" | "sm";
  user_role?: string;
};

type StyledLabelProps = {
  user_role?: string;
};

type StyledActiveStatusProps = {
    size: "md" | "sm",
    bgColor?: ColorType
}

export const StyledImageCropper = styled(View)<StyledImageCropperProps>`
  width: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  height: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  position: relative;
  overflow: hidden;
  border-radius: 50%;
  border: 2px solid;
  border-color: ${(props) =>
    props.user_role === "GymGroup" ? Colors.Yellow300 : Colors.White};
`;

export const StyledProfileImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: cover;
`;

export const StyledLabel = styled(View)<StyledLabelProps>`
  position: absolute;
  bottom: 0px;
  background-color: ${(props) =>
    props.user_role === "GymGroup" ? Colors.Yellow500 : Colors.Grey100};
  color: ${Colors.Grey500};
  width: fit-content;
  line-height: 0px;
  padding: 0.2px 15px;
  border-radius: ${BORDER_RADIUS_CONTAINER};
`;

export const StyledContainer = styled(View)`
  display: flex;
  justify-content: center;
  width: fit-content;
  position: relative;
`;

export const StyledActiveStatusContainer = styled(View)<StyledActiveStatusProps>`
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    bottom: ${(props) => props.size === "sm" ? "0px" : "10px"};
    right: 3px;
    border-radius: ${BORDER_RADIUS_CONTAINER};
    background-color: ${(props) => props.bgColor ? Colors[props.bgColor] : Colors.Lila500};
    width: 20px;
    height: 20px;
    border: ${"2px solid " + Colors.White};
`;
