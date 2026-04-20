
import styled, { css } from "styled-components";
import { ContainerPosition } from "./DrawerType";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";


interface ContainerStyleProps {
    isOpen: boolean;
    containerHeight: number; // value in percent (0-1)
    containerWidth: number; // value in percent (0-1)
    position?: ContainerPosition;
}

export const Root = styled(View)`
    width: 100%;
`;

const AbstractContainer = styled(View)<ContainerStyleProps>`
    transition: transform 0.3s cubic-bezier(0.61, 1, 0.88, 1);
    flex-direction: column;
    display: flex;
    position: fixed;
    z-index: 3;
    height: ${(props) => `${props.containerHeight * 100}%`};
    justify-content: center;
    align-items: center;
    align-self: center;
    margin-left: auto;
    margin-right: auto;
`;

export const ContainerLeft = styled(AbstractContainer)`
    transform: ${(props) => (props.isOpen ? "translateX(0%)" : "translateX(-100%)")};
    width: 100%;
    max-width: 350px;
    left: 0;
    top: 0;
    bottom: 0;

    @media (min-width: 1140px) {
       width: ${(props) => `${props.containerWidth * 100}%`};
    }
`;

export const ContainerRight = styled(AbstractContainer)`
    transform: ${(props) => (props.isOpen ? "translateX(0%)" : "translateX(100%)")};
    width: 100%;
    max-width: 350px;
    bottom: 0;
    top: 0;
    right: 0;

    @media (min-width: 1140px) {
       width: ${(props) => `${props.containerWidth * 100}%`};
    }
`;

export const ContainerBottom = styled(AbstractContainer)`
    transform: ${(props) => (props.isOpen ? "translateY(0%)" : "translateY(100%)")};
    width: 100%;
    left: 0;
    right: 0;
    bottom: 0;

    @media (min-width: 1140px) {
       width: ${(props) => `${props.containerWidth * 100}%`};
    }
`;

export const ContainerTop = styled(AbstractContainer)`
    transform: ${(props) => (props.isOpen ? "translateY(0%)" : "translateY(-100%)")};
    width: 100%;
    left: 0;
    right: 0;
    top: 0;

    @media (min-width: 1140px) {
       width: ${(props) => `${props.containerWidth * 100}%`};
    }
`;

export const Backdrop = styled(View)`
    position: fixed;
    height: 100%;
    width: 100%;
    z-index: 2;
    left: 0;
    top: 0;
    background-color: ${Colors.Black};
    opacity: 0.2;
`;
