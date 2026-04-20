import styled, { css } from "styled-components";
import { ButtonProps } from "../button/ButtonProps";
import { Button } from "../button/Button";
import { Link } from "../link/Link"


type StyleRootProps = {
    disabled?: boolean
} & ButtonProps;

export const Root = styled(Button)<StyleRootProps>`
    background: none;
	color: inherit;
	border: none;
	padding: 0;
	font: inherit;
	cursor: pointer;
	outline: inherit;
    &:hover {
        cursor: pointer;
    }
    ${(props) => props.disabled && 
    css`
        pointerEvents: "none";
        opacity: 0.5;
    `}
`;

export const InternalLink = styled(Link)`
    text-decoration: none;
    &:hover {
        cursor: pointer;
    }
`;