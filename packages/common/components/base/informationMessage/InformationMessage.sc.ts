
import styled from 'styled-components';
import { View } from '../../essentials/view/View';

type ContainerProps = {
    bgColor: string;
}

export const Container = styled(View)<ContainerProps>`
    background-color: ${props => props.bgColor};
`;