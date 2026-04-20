import styled from "styled-components";
import { Colors } from "../../../util/Colors";
import { BORDER_RADIUS_CONTAINER, CARD_STYLES } from "../../../util/Styles";
import { Image } from "../../essentials/image/Image";
import { Link } from "../../essentials/link/Link";
import { View } from "../../essentials/view/View";
import { TextFormat } from "../textFormat/TextFormat";

type StyledImageCropperProps = {
  size: "md" | "sm";
};

export const StyledLink = styled(Link)`
  background: none;
  border: none;
  cursor: pointer;
`;

export const StyledImageCropper = styled(View)<StyledImageCropperProps>`
  width: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  height: ${(props) => (props.size === "sm" ? "60px" : "104px")};
  position: relative;
  overflow: hidden;
  border-radius: 50%;
  border: ${"2px solid " + Colors.White};
`;

export const StyledImageContainer = styled(View)`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${Colors.Grey100};
  border-radius: ${BORDER_RADIUS_CONTAINER};
  width: 60px;
  height: 60px;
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

export const StyledImgContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 1rem;
  justify-content: center;
  align-items: center;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const StyledTextFormat = styled(TextFormat)`
  margin-top: -1rem;
`;

export const StyledCardContainer = styled(View)`
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  height: auto;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  padding: 0.75rem;
  gap: 1rem;
  align-items: center;
  overflow-wrap: anywhere;
`;

export const StyledIconButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 80px;
  gap: 0.5rem;
`;
