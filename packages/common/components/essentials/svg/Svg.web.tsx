import * as React from "react";
import { FunctionComponent } from 'react';
import { SvgProps } from './SvgType';


export const Svg: FunctionComponent<SvgProps> = ({children, ...props}: SvgProps) => {    
    return (
        <svg {...props}>{children}</svg>
    )
}