import { View } from "@monorepo/common/components/essentials/view/View";
import styled, { css } from "styled-components";
import { Colors } from "../../../util/Colors";

export const StyledContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1.5rem;
  @media (max-width: 520px) {
    gap: 0.2rem;
  }
`;

export const Container = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const StyledInputContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.25rem;
`;

export const StyledEditButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 0.25rem;
`;
