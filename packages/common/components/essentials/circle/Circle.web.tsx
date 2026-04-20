import * as React from "react";
import { FunctionComponent } from 'react';
import { CircleProps } from './CircleType';


export const Circle: FunctionComponent<CircleProps> = ({children, ...props}: CircleProps) => {    
    return (
        <circle {...props}>{children}</circle>
    )
}