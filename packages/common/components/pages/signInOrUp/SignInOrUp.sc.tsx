import { View } from "@monorepo/common/components/essentials/view/View";
import styled from "styled-components";
import { Breakpoints } from "@monorepo/common/util/Types";

export const Root = styled(View)`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const InnerContainer = styled(View)`
  padding: 16px;
  flex-direction: column;
  display: flex;
  flex: 1;
  overflow: hidden;
  gap: 16px;
`;

export const FormContent = styled(View)`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 16px;
  align-items: center;
  width: 100%;
`;

export const StyledTextFieldContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 440px;
  width: 100%;
`;

export const InlineContainer = styled(View)`
  display: flex;
  flex-direction: column;
  width: 100%;
  align-items: center;

  @media (min-width: ${Breakpoints.M}px) {
    gap: 32px;
    flex-direction: row;
  }
`;

export const CeckBoxContainer = styled(View)`
  display: flex;
  justify-content: flex-start;
  width: 100%;
  align-items: flex-start;
  margin-bottom: 16px;
`;
