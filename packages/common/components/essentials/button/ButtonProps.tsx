import * as React from 'react';
import {
    NativeSyntheticEvent,
    TargetedEvent
} from "react-native";
import { IconType } from "../../../util/Icons";
import { StylePropNative } from "../../../util/StyleProps";
  
export type ButtonProps = React.PropsWithChildren<{
    id?: string;
    text?: string;
    icon?: IconType;
    onClick?: () => void;
    onFocus?: (event: NativeSyntheticEvent<TargetedEvent>) => void;
    onBlur?: (e: NativeSyntheticEvent<TargetedEvent>) => void;
    disabled?: boolean;
  }> & StylePropNative;