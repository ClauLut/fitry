import * as React from 'react';
import { PropsWithChildren } from 'react';
import { View as NativeView, TouchableOpacity, GestureResponderEvent } from 'react-native';
import { StylePropNative } from '../../../util/StyleProps';

export type ViewProps = PropsWithChildren<{
    id?: string;
    role?: string;
    onClick?: (event: GestureResponderEvent) => void;
}> & StylePropNative;

export const View = React.forwardRef<any, ViewProps>((props: ViewProps, forwardedRef) => {
    return (
        <>{/* @ts-ignore*/}
        {props.onClick && <TouchableOpacity style={props.style} ref={forwardedRef} id={props.id}>{props.children}</TouchableOpacity>}
        {/* @ts-ignore*/}
        {!props.onClick && <NativeView style={props.style} ref={forwardedRef} id={props.id}>{props.children}</NativeView>}
        </>
    )
})