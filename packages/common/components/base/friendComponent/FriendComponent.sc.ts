import styled from "styled-components";
import { Colors } from "../../../util/Colors";
import { BORDER_RADIUS_CONTAINER, CARD_STYLES } from "../../../util/Styles";
import { Image } from "../../essentials/image/Image";
import { View } from "../../essentials/view/View";

type StyledImageCropperProps = {
  size: "md" | "sm";
  gymGroup?: boolean;
};

export const StyledImageCropper = styled(View)<StyledImageCropperProps>`
  width: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  height: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  position: relative;
  overflow: hidden;
  border-radius: 50%;
  border: ${"2px solid " + Colors.White};
  border: ${(props) => (props.gymGroup === true ? "5px solid #ffbf22" : "0px")};
`;

export const StyledProfileImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: cover;
`;

export const StyledLabel = styled(View)`
  position: absolute;
  bottom: 0px;
  background-color: ${Colors.Grey100};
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

export const StyledCardContainer = styled(View)`
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  width: fit-content;
  height: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0.75rem;
  align-items: center;
`;
