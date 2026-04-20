import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";

export const Root = styled(View)``;

export const SettingsContainer = styled(View)`
  display: flex;
  gap: 16px;
  flex-direction: column;
`;

export const StyledButton = styled(View)`
  margin-top: 4rem;
`;

export const ButtonContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 4rem;
  align-items: center;
  width: 100%;
`;
