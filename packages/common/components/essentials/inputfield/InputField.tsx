import * as React from "react";
import { TextInput } from "react-native";
import { InputFieldPropsRaw } from "./InputFieldProps";

// currently available types: text, textarea, email, url, number

export type InputFieldProps = {
  onChange: (newVal: string) => void;
  value?: string | number;
} & InputFieldPropsRaw;

export const InputField = React.forwardRef<any, InputFieldProps>(
  ({ elementProps, ...props }: InputFieldProps, forwardedRef) => {
    return (
      <>
        {/* @ts-ignore*/}
        {props.type === "text" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            defaultValue={props.defaultValue}
            editable={!props.readOnly}
            keyboardType={"default"}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            onKeyPress={props.onInput}
            placeholder={props.placeholder}
          />
        )}
        {props.type === "textarea" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            multiline
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            editable={!props.readOnly}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            placeholder={props.placeholder}
            numberOfLines={props.numberOfLines}
          />
        )}
        {props.type === "email" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            editable={!props.readOnly}
            keyboardType={"email-address"}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            placeholder={props.placeholder}
          />
        )}
        {props.type === "url" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            editable={!props.readOnly}
            keyboardType={"url"}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            placeholder={props.placeholder}
          />
        )}
        {props.type === "number" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            editable={!props.readOnly}
            keyboardType={"numeric"}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            placeholder={props.placeholder}
          />
        )}
        {props.type === "password" && (
          /* @ts-ignore*/
          <TextInput
            ref={forwardedRef}
            value={props.value?.toString()}
            onChangeText={(text) => {
              props.onChange && props.onChange(text);
            }}
            autoFocus={props.autoFocus}
            editable={!props.readOnly}
            keyboardType={"numeric"}
            maxLength={props.maxLength}
            onBlur={props.onBlur}
            onFocus={props.onFocus}
            placeholder={props.placeholder}
            secureTextEntry={true}
          />
        )}
        {props.type === "checkbox" && /*TODO: implement native checkbox*/ <></>}
      </>
    );
  }
);
