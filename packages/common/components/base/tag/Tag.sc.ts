import styled from "styled-components";
import { Colors } from "../../../util/Colors";
import { Button } from "../../essentials/button/Button";
import { Icon } from "../../essentials/icon/Icon";
import { View } from "../../essentials/view/View";

type StyledTagContainerProps = {
    bgColor: string;
    closeable: boolean;
}

export const StyledTagContainer = styled(View)<StyledTagContainerProps>`
    display: flex;
    flex-direction: row;
    align-items: center;
    text-align: center;
    gap: 5px;
    padding-left: 10px;
    padding-right: ${(props) => props.closeable ? "5px" : "10px"};
    height: 22px;
    width: fit-content;
    border-radius: 11px;
    background-color: ${props => props.bgColor};
`;

export const StyledIcon = styled(Icon)`
    height: 12px;
`

export const StyledIconContainer = styled(Button)`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    border: 2px solid ${Colors.White};
    height: 16px;
    width: 16px;
    border-radius: 12px;
    background: none;
    cursor: pointer;
`
