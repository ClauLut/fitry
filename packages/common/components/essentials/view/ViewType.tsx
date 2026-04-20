import { PropsWithChildren } from 'react';
import { StyleProp, ViewStyle } from 'react-native';

export type ViewPropsNative = PropsWithChildren<{
    style?: StyleProp<ViewStyle>
}>;


export type ViewPropsWeb = PropsWithChildren<{
    name?: string,
    className?: string
}>;