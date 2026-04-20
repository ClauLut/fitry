import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Breakpoints } from "@monorepo/common/util/Types";
import { TRAINING_OVERVIEW_CONTAINER } from "@monorepo/common/util/Styles";


export const Root = styled(View)`
${TRAINING_OVERVIEW_CONTAINER}
`;

export const InlineContainer = styled(View)`
    display: flex;
    flex-direction: column;
    width: 100%;
    align-items: flex-start;
    
    @media (min-width: ${Breakpoints.M}px) {
       gap: 32px;
       flex-direction: row;
       align-items: center;
    }
`;

export const ButtonContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 0.5rem;
`;