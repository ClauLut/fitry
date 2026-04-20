import styled from 'styled-components';
import { TRAINING_CREATE_CONTAINER } from '../../../util/Styles';
import { Link } from '../../essentials/link/Link';
import { View } from '../../essentials/view/View';

type StyledDivProps = {
    bgColor: boolean
}
  
export const StyledDiv = styled(View)<StyledDivProps>`
     ${TRAINING_CREATE_CONTAINER}
`;


export const StyledLink = styled(Link)`
    background: none;
    border: none;
`;

export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`