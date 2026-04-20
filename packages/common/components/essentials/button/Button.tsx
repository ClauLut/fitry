import * as React from "react";
import { GestureResponderEvent, TouchableOpacity } from "react-native";
import { TextFormat } from "../../base/textFormat/TextFormat";
import {ButtonProps} from './ButtonProps';

export const Button = React.forwardRef<any, ButtonProps>(
  (
    {
      text,
      style,
      onClick,
      onFocus,
      onBlur,
      disabled,
      children,
      id,
    }: ButtonProps,
    forwardRef
  ) => {

    const handleClick = (e: GestureResponderEvent) => {
      e.preventDefault(); 
      onClick && onClick();
    }
    return (
      <>
        {/* @ts-ignore*/}
        <TouchableOpacity
          ref={forwardRef}
          style={style}
          onPress={!disabled ? (e) => handleClick(e) : () => {}}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          {text && <TextFormat type="buttonTypo">{text}</TextFormat>}
          {children}
        </TouchableOpacity>
      </>
    );
  }
);