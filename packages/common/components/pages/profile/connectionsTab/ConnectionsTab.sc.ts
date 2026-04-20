import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";

export const StyledInnerContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const StyledConnectionsContainer = styled(View)`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1rem;
`;