import styled, { css } from "styled-components";
import { TouchableOpacity } from "@monorepo/common/components/essentials/touchableOpacity/TouchableOpacity";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Breakpoints } from "@monorepo/common/util/Types";


export type ActiveTabContainerProps = {
    isActive: boolean;
    backgroundColor: string;
}

export const TabContainer = styled(View)<ActiveTabContainerProps>`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    padding-inline: 16px;
    flex-grow: 0;
    border-radius: 25px;
    transition: flex-grow 0.35s ease-in-out;
    height: 50px;
    width: 30px;
   
    ${(props) =>
        props.isActive &&
        css`
            flex-grow: 1;
            background-color: ${props.backgroundColor};

            @media (min-width: ${Breakpoints.S}px) {
                flex-grow: 0.5
            }
        `
    }   

    @media (min-width: ${Breakpoints.M}px) {
        width: auto;
        background-color: transparent;
    }
`;

export const TouchableTabContainer = styled(TouchableOpacity)`
    display: flex;
    justify-content: flex-start;
    align-items: center;
    height: 100%;
    padding-inline: 8px;
    gap: 6px;
    z-index: 2;

    @media (min-width: ${Breakpoints.S}px) {
        gap: 16px;
    }

    @media (min-width: ${Breakpoints.M}px) {
       width: 170px;
    }
    
`;

export const TextContainer = styled(View)<{isActive: boolean}>`
    display: none;
    text-align: start;
    justify-content: flex-start;

    ${(props) =>
        props.isActive &&
        css`
            display: none;
            
            @media (min-width: ${Breakpoints.S}px) {
                display: block;
            }
        `
    }   

    @media (min-width: ${Breakpoints.M}px) {
        display: block;
    }
`;

export const ColoredBackground = styled(View)<ActiveTabContainerProps>`
    @media (min-width: ${Breakpoints.M}px) {
        width: 200px;
        height: 50px;
        transform: scale(0.5);
        transition: transform 0.5s ease;
        position: absolute;
       
        ${(props) =>
            props.isActive &&
            css`
                border-radius: 25px;
                transform: scale(1);
                background-color: ${props.backgroundColor};
            `
        }   
    }
`;

export const IconContainer = styled(View)`
    width: 40px;
    height: 40px;
    justify-content: center;
    align-items: center;
    display: flex;
`;

