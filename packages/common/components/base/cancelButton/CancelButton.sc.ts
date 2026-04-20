import { Button } from "@monorepo/common/components/essentials/button/Button";
import styled from "styled-components";
import { Icon } from "../../essentials/icon/Icon";
import { View } from "../../essentials/view/View";

export const StyledButton = styled(Button)`
   display: flex;
   flex-direction: row;
   align-items: center;
   gap: 0.5rem;
   border: none;
   background: none;
   cursor: pointer;
`

export const StyledIcon = styled(Icon)`
    height: 0.8rem;
    cursor: pointer;
`

type StyledViewProps = {
    bgColor?: string
}

export const StyledView = styled(View)<StyledViewProps>`
   display: flex;
   flex-direction: row;
   align-items: center;
   justify-content: center;
   border-radius: 2rem;
   background-color: ${props => props.bgColor};
   height: 1.3rem;
   width: 1.3rem;
   cursor: pointer;
`

