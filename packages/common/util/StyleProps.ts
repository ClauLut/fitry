import { StyleProp, ViewStyle } from "react-native"

export type StylePropWeb = {
    className?: string,
}

export type StylePropNative = {
    style?: StyleProp<ViewStyle>, 
}