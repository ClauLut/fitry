import React, { FunctionComponent } from 'react';
import { Text as NativeText } from 'react-native';
import { PropsWithChildren } from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { Textformats } from '../../../util/Typography'

export type TextProps = PropsWithChildren<{
    style?: StyleProp<TextStyle>,
    textFormat?: Textformats
}>;


export const Text: FunctionComponent<TextProps> = ({children, style}) => {
    return (
        <>{/* @ts-ignore*/}
            <NativeText style={style} >
                {children}
            </NativeText>
        </>
    )
}