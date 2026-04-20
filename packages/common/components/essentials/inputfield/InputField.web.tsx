import * as React from "react";
import { InputFieldPropsRaw } from "./InputFieldProps.web";
import { StylePropWeb } from "../../../util/StyleProps";

export type InputFieldProps = {
  onChange: (newVal: string) => void;
  value?: string | number;
} & InputFieldPropsRaw &
  StylePropWeb;

export const InputField = React.forwardRef<
  HTMLTextAreaElement | HTMLInputElement,
  InputFieldProps
>(
  (
    {
      elementProps,
      labelId,
      onChange,
      size,
      numberOfLines,
      ...props
    }: InputFieldProps,
    forwardedRef
  ) => {
    const handleChange = (event: any) => {
      if (onChange) {
        onChange(event.target.value);
      }
    };
    return (
      <>
        {props.type === "textarea" && (
          <textarea
            aria-labelledby={labelId}
            onChange={handleChange}
            {...elementProps}
            ref={forwardedRef as React.ForwardedRef<HTMLTextAreaElement>}
            id={props.id}
            className={props.className}
            autoComplete={props.autoComplete}
            autoFocus={props.autoFocus}
            minLength={props.minLength}
            maxLength={props.maxLength}
            onInvalid={props.onInvalid}
            onSelect={props.onSelect}
            placeholder={props.placeholder}
            required={props.required}
            readOnly={props.readOnly}
          />
        )}
        {props.type != "textarea" && (
          <input
            onBlur={props.onBlur}
            value={props.value}
            aria-labelledby={labelId}
            onChange={handleChange}
            onClick={props.onClick}
            placeholder={props.placeholder}
            {...elementProps}
            ref={forwardedRef as React.ForwardedRef<HTMLInputElement>}
            id={props.id}
            size={numberOfLines}
            className={props.className}
            type={props.type}
            autoComplete={props.autoComplete}
            autoFocus={props.autoFocus}
            min={props.min}
            max={props.max}
            minLength={props.minLength}
            maxLength={props.maxLength}
            onInvalid={props.onInvalid}
            onSelect={props.onSelect}
            pattern={props.pattern}
            required={props.required}
            readOnly={props.readOnly}
          />
        )}
      </>
    );
  }
);
