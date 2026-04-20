import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import {
  BORDER_RADIUS_CONTAINER,
  CARD_STYLES,
} from "@monorepo/common/util/Styles";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Link } from "../../essentials/link/Link";

export const CardContainer = styled(View)`
  background-color: ${Colors.White};
  border:  ${CARD_STYLES.border};;
  border-radius: ${CARD_STYLES.borderRadius};
  max-width:  ${CARD_STYLES.maxWidth};
  height: ${CARD_STYLES.height};
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 16px;
  justify-content: space-between;
`;

export const StyledLink = styled(Link)`
  background: none;
  border:none;
  cursor: pointer;
  display: contents;
  width: 100%;
`;

export const StyledImageContainer = styled(View)`
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: ${Colors.Grey100};
    border-radius: ${BORDER_RADIUS_CONTAINER};
    width:  60px;
    height: 60px;
`;

export const StyledTextContainer = styled(View)`
    position: relative;
    display: flex;
    flex-direction: column;
    padding-left: 16px;
    height: 100%;
    max-width: 250px;
`;

export const StyledLeftContainer = styled(View)`
    display: flex;
    flex-direction: row;
    align-items: center;
`;