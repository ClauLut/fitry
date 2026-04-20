import { Colors } from "@monorepo/common/util/Colors";
import styled from "styled-components";
import {
    CARD_STYLES, TRAINING_OVERVIEW_CONTAINER
} from "@monorepo/common/util/Styles";
import { View } from "../../essentials/view/View";

export const InnerContainer = styled(View)`
  display: flex;
  flex-direction: row;
  width: 100%;
  gap: 1rem;
  align-items: center;
`;

export const InnerText = styled(View)`
  display: flex;
  flex-direction: column;
  padding: 1rem;
`;

export const InnerRow = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 2rem;
`;

export const Container = styled(View)`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 1rem;
  align-items: center;
`;

export const StyledContainer = styled(View)`
  background-color: ${Colors.White};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  height: ${CARD_STYLES.height};
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 2rem;
  padding-left: 6px;
  padding-right: 12px;
  justify-content: space-between;
`;

export const StyledNotesContainer = styled(View)`
  background-color: ${Colors.White};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  max-width: ${CARD_STYLES.maxWidth};
  height: auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 1rem;
  padding-right: 1rem;
  justify-content: space-between;
  overflow-wrap: anywhere;
`;


export const StyledExerciseViewContainer = styled(View)`
  ${TRAINING_OVERVIEW_CONTAINER}
`

export const StyledSubheadingContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 1.2rem;
  margin-top: 20px;
`;

export const StyledExerciseProgressesContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  flex-wrap: wrap;
`;