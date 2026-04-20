import { View } from "@monorepo/common/components/essentials/view/View";
import styled from "styled-components";
import { TextFormat } from "../textFormat/TextFormat";

export const StyledContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 2rem;
`;

export const StyledInputContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
`;

export const StyledFieldContainer = styled(View)`
  width: 170px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
`;

export const StyledEditButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 1rem;
  align-items: center;
`;

export const StyledOuterContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
`;

export const LastLogContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: start;
  width: 100%;
  margin-left: 4rem;
`;

export const SkipContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
`;

export const StyledSkipText = styled(TextFormat)`
  position: absolute;
  top: 20px;
`
