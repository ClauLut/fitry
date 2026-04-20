import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { CARD_STYLES } from "@monorepo/common/util/Styles";
import styled from "styled-components";
import { Link } from "../../essentials/link/Link";
import { TextFormat } from "../textFormat/TextFormat";

type StyledImageContainerProps = {
  color?: string;
};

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

export const StyledImageContainer = styled(View)<StyledImageContainerProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.color ?? Colors.Grey100};
  border-radius: 10px;
  width: 60px;
  height: 60px;
`;

export const StyledImageContainerRounded = styled(View)<StyledImageContainerProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.color ?? Colors.Grey100};
  border-radius: 30px;
  width: 60px;
  height: 60px;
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
    max-width: 8rem;
  }
`;

export const StyledInfoContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;
  bottom: 10px;
  transform: translateY(-10px);
`;

export const StyledLeftContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

export const StyledEditButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: end;
  gap: 5px;
`;

export const StyledLink = styled(Link)`
  background: none;
  border: none;
  cursor: pointer;
`;

export const StyledTextFormat = styled(TextFormat)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  width: 100%;
`;
