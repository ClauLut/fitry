import { Link } from "@monorepo/common/components/essentials/link/Link";
import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Image } from "@monorepo/common/components/essentials/image/Image";

export const SlideRoot = styled(View)`
    display: flex;
    flex: 1;
    height: 100%;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export const SlideContent = styled(View)`
    width: 100%;
    display: flex;
    flex-grow: 1; 
    justify-content: center;
`;

export const TextContainer = styled(View)`
    align-items: center;
    text-align: center;
    justify-content: center;
    display: flex;
    flex-direction: column;
    max-width: 800px;
    padding: 32px 16px;
`;

export const ColorContainer = styled(View)<{color: string}>`
    background-color: ${(props) => props.color};
    width: 100%;
    display: flex;
    flex: 1;
    justify-content: center;
    position: relative;
    border-bottom-left-radius: 50%;
    border-bottom-right-radius: 50%;
    height: 100%;
`;

export const SytledImage = styled(Image)`
    position: absolute;
    bottom: -128px;
`;

