import * as React from "react";
import { FunctionComponent } from "react";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon"
import * as sc from './IconButton.sc';
import { ColorType } from "../../../util/Colors"
import { IconType } from "../../../util/Icons"
import { IconButtonSize, IconButtonSizes } from "../../../util/Sizes"
import { ButtonProps } from "@monorepo/common/components/essentials/button/ButtonProps";


export type IconButtonProps = {
    icon: IconType,
    size: IconButtonSize,
    type: "primary" | "secondary",
    bgColor?: ColorType,
} & ButtonProps;

export const IconButton = React.forwardRef<any, IconButtonProps>(({icon, size, type, bgColor, ...props}: IconButtonProps, forwardRef) => {
    
    return (
            <sc.StyledIconButtonContainer size={size} bgColor={bgColor} type={type} icon={icon} {...props} ref={forwardRef}>
                <Icon type={icon} size={IconButtonSizes[size].iconSize}/>
            </sc.StyledIconButtonContainer>
    ) 
});
