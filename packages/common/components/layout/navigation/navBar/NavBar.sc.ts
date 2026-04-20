import styled from 'styled-components';
import { Colors } from '@monorepo/common/util/Colors';
import { View } from '@monorepo/common/components/essentials/view/View';
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { Button } from "@monorepo/common/components/essentials/button/Button";
import { Breakpoints } from '@monorepo/common/util/Types';


export const BackgroundContainer = styled(View)`
    display: flex;
    background-color: ${Colors.Grey100};
    padding: 8px;
    position: relative;
    border-radius: 25px;
    margin: 6px;
    
    @media (min-width: ${Breakpoints.M}px) {
        flex-direction: column;
        width: 200px;
        align-items: center;
        padding: 16px;
        margin: 16px;
  }
`;

export const TabList = styled(View)`
    flex-direction: row;
    justify-content: space-between;
    display: flex;
    align-items: center;
    width: 100%;
    
    @media (min-width: ${Breakpoints.M}px) {
        flex-direction: column;
        width: 200px;
        gap: 16px;
        margin-top: 32px;
    }
`;

export const StyledImage = styled(Image)`
    display: none;

    @media (min-width: ${Breakpoints.M}px) {
        display: unset;
        width: 150px;
        margin: 32px 0;
    }
`;

export const StyledButton = styled(Button)`
    display: none;
    
    @media (min-width: ${Breakpoints.M}px) {
        display: unset;
        background: none;
        border: none;
        cursor: pointer;
    }
`
