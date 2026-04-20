import {Circle as NativeCircle } from 'react-native-svg';
import * as React from "react";
import { FunctionComponent } from 'react';
import { CircleProps } from './CircleType';


export const Circle: FunctionComponent<CircleProps> = ({children, ...props}: CircleProps) => {    
    return (
        <NativeCircle {...props}>{children}</NativeCircle>
    )
}