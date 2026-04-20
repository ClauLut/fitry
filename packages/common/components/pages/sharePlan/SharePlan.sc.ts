import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { TRAINING_CREATE_CONTAINER } from "@monorepo/common/util/Styles";

export const Root = styled(View)`
 ${TRAINING_CREATE_CONTAINER}
`;

export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 0.5rem;
`

