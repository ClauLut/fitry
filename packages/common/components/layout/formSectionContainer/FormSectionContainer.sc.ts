import { View } from '@monorepo/common/components/essentials/view/View';
import styled from 'styled-components';

export const StyledRoot = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: 2rem;
    margin-bottom: 2rem;
`;

export const InlineContainer = styled(View)<{hasTitle: boolean}>`
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    gap: 16px;
    justify-content: ${props => props.hasTitle ? "flex-start" : "center"};
`;

type StyledContainerProps = {
    color: string,
}


export const StyledNumberContainer = styled(View)`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
`;

export const StyledContainer = styled(View)<StyledContainerProps>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 1.2rem;
    border-radius: 1rem;
    width: 1.2rem;
    background-color: ${props => props.color};
`;

