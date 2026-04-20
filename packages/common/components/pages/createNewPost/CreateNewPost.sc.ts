import styled from 'styled-components';
import { TRAINING_CREATE_CONTAINER } from '../../../util/Styles';
import { View } from '../../essentials/view/View';

type StyledDivProps = {
    bgColor: boolean
}
  
export const StyledDiv = styled(View)<StyledDivProps>`
    ${TRAINING_CREATE_CONTAINER}
`;


export const StyledSelectContainer = styled(View)`
    display: flex;
    justify-content: center;
    flex-direction: row;
    width: 100%;
    gap: 1rem;
`;

export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: row;
    justify-content: center;
    width: 100%;
`;