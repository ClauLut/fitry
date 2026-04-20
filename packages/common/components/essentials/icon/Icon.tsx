import React, { FunctionComponent } from 'react';
import { iconToFragment } from '../../../util/Icons';
import { View } from '../../essentials/view/View';
import styled, { css } from 'styled-components';
import { IconSize, IconSizes } from '../../../util/Sizes';
import { IconType } from '../../../util/Icons'
import { StylePropNative } from '../../../util/StyleProps';

export type IconProps = {
    type: IconType;
    size?: IconSize;
    onClick?: () => void;
} & StylePropNative;


type StyledIconContainerProps = {
    size?: IconSize
}

export const StyledIconContainer = styled(View)<StyledIconContainerProps>`
    ${(props) => props.size && css`
         width: ${IconSizes[props.size].width};
    `}
`;

export const Icon: FunctionComponent<IconProps> = ({type,style, size, ...props}: IconProps) => {
    const Fragment = iconToFragment(type);

    return (
        <StyledIconContainer size={size}>
            {/* @ts-ignore*/}
            <Fragment style={style} onClick={props.onClick}/>
        </StyledIconContainer>
    )
}