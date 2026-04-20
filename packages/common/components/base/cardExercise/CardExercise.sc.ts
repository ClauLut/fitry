import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import {
  BORDER_RADIUS_CONTAINER,
  CARD_STYLES,
} from "@monorepo/common/util/Styles";
import { View } from "@monorepo/common/components/essentials/view/View";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { Link } from "../../essentials/link/Link";

export const StyledContainer = styled(View)`
  background-color: ${Colors.White};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  max-width: ${CARD_STYLES.maxWidth};
  height: ${CARD_STYLES.height};
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 6px;
  padding-right: 12px;
  justify-content: space-between;
`;

export const ContainerLink = styled(Link)`
  background: none;
  border: none;
  cursor: pointer;
`;

export const StyledImageContainer = styled(View)`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${Colors.Grey100};
  border-radius: ${BORDER_RADIUS_CONTAINER};
  width: 100px;
  height: 80px;
  @media (max-width: 400px) {
    display: none;
  }
`;

export const StyledTextContainer = styled(View)`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-left: 1rem;
  max-width: 15rem;
  overflow-wrap: anywhere;
  text-align: start;
  @media (max-width: 488px) {
    max-width: 10rem;
  }
  @media (max-width: 400px) {
    max-width: 12rem;
  }
`;

export const StyledLeftContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const StyledTextFormat = styled(TextFormat)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  text-align: start;
  width: 100%;
`;

export const StyledInfoContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
`;

export const StyledImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: cover;
`;

export const StyledImageCropper = styled(View)`
  width: 24px;
  height: 24px;
  position: relative;
  overflow: hidden;
  border-radius: 50%;
`;

export const StyledEditButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 5px;
`;

export const StyledLink = styled(Link)`
  background: none;
  border: none;
  cursor: pointer;
`;
