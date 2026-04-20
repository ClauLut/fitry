import { View } from "@monorepo/common/components/essentials/view/View";
import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import {
  BORDER_THIN_STYLES,
  BORDER_THIN_STYLES_INVERSE,
  CARD_STYLES,
} from "@monorepo/common/util/Styles";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";

type PostingCardProps = {
  hide?: boolean;
};

export const OverlayPostingCard = styled(View)<PostingCardProps>`
  padding: ${BORDER_THIN_STYLES.padding};
  border: ${BORDER_THIN_STYLES.border};
  border-radius: ${BORDER_THIN_STYLES.borderRadius};
  background-color: ${({ hide }) =>
    hide ? "rgba(128, 128, 128, 0.5)" : "transparent"};
  max-width: ${CARD_STYLES.maxWidth};
  height: 100%;
  position: relative;
  z-index: 9999999;
`;

export const PostingCard = styled(View)<PostingCardProps>`
  padding: ${({ hide }) => (hide ? BORDER_THIN_STYLES.padding : "")};
  border: ${({ hide }) => (hide ? BORDER_THIN_STYLES.border : "")};
  border-radius: ${BORDER_THIN_STYLES.borderRadius};
  background-color: ${Colors.White};
  max-width: ${CARD_STYLES.maxWidth};
  position: relative;
  width: 100%;
  z-index: 2;
`;

export const StyledActionButtonContainer = styled(View)`
  position: absolute;
  right: 5px;
  top: 5px;
`;

export const PostingContent = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
`;

export const TextContainer = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const StyledImageContainer = styled(View)`
  height: 200px;
  margin-bottom: 10px;
  max-width: ${CARD_STYLES.maxWidth};
  position: relative;
  overflow: hidden;
  border-radius: ${BORDER_THIN_STYLES.borderRadius};
`;

export const StyledImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: contain;
`;

export const StyledBeforeAfterContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

export const PostingDetails = styled(View)`
  display: flex;
  gap: 5px;
  flex-direction: row;
  width: 100%;
`;

export const StyledTextFormat = styled(TextFormat)`
  line-height: 0px;
`;

export const ApplauseContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  justify-content: flex-end;
`;


export const BadgeContainer  = styled(View)`
    gap: 5px;   
    display: flex;
    flex-direction: row;
`;