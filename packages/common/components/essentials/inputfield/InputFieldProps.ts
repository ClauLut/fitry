import { NativeSyntheticEvent, TextInputKeyPressEventData } from "react-native";
import { StylePropNative } from "../../../util/StyleProps";
import { SharedInputProps } from "../../../util/Types";

export type InputFieldPropsRaw = {
    onInput?:(e: NativeSyntheticEvent<TextInputKeyPressEventData>) => void;
 } & StylePropNative
 & SharedInputProps;

