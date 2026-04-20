
import styled, { css } from 'styled-components';
import { Colors, ColorType } from '../../../util/Colors';
import { IconButtonSize, IconButtonSizes } from '../../../util/Sizes';
import { Button } from '@monorepo/common/components/essentials/button/Button';
import { BORDER_THIN_STYLES } from '../../../util/Styles';

type ContainerProps = {
    size: IconButtonSize,
    type: "primary" | "secondary",
    bgColor?: ColorType,
};

export const StyledIconButtonContainer = styled(Button)<ContainerProps>`
    ${(props: ContainerProps) => props.type === "secondary" ? 
        css`
            border: ${BORDER_THIN_STYLES};
            background-color: ${Colors.White};
            border-radius: 25px;
        `
        : css `
            border: 1px solid ${props.bgColor ? Colors[props.bgColor] : Colors.White};
            border-radius: 25px;
            background-color: ${props.bgColor ? Colors[props.bgColor] : Colors.White};
        `
    }
    width: ${(props) => IconButtonSizes[props.size].width};
    height: ${(props) => IconButtonSizes[props.size].height};
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
`;