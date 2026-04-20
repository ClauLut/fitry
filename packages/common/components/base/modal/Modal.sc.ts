import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import { CARD_STYLES } from "@monorepo/common/util/Styles";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "@monorepo/common/components/essentials/view/View";

export const StyledBackground = styled(View)`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
`;

export const StyledContainer = styled(View)`
  margin: auto;
  width: 90%;
  max-width: 40rem;
  background: ${Colors.White};
  border-radius: ${CARD_STYLES.borderRadius};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 4rem;
  padding-bottom: 4rem;
  justify-content: center;
`;

export const StyledTextContainer = styled(View)`
  display: flex;
  align-items: center;
  flex-direction: column;
  height: 100%;
  width: 80%;
`;

export const StyledButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  width: 18rem;
  margin-top: 2rem;
`;


export const StyledInfoContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  margin-top: 2rem;
`;


