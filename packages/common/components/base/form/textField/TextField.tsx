import * as React from "react";
import { Theme, Themes } from "@monorepo/common/util/Colors";
import {
  InputElementProps,
  ValidationErrors,
} from "@monorepo/common/util/Types";
import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { InputContainer } from "@monorepo/common/components/base/form/inputContainer/InputContainer";
import { useInputElement } from "@monorepo/common/components/base/form/inputContainer/useInputElement";
import * as sc from "./TextField.sc";
import { useInsideClick } from "@monorepo/common/util/hooks/useInsideClick";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { InputFieldWidthDefinition } from "../../../../util/Sizes";

export type TextFieldProps = {
  value?: string;
  onChange: (newVal: string) => void;
  theme?: Themes;
  label: string;
  disablePasswordValidation?: boolean;
  customValidation?: (
    object: string | number | Date | null
  ) => ValidationErrors;
  labelHidden?: boolean;
} & InputFieldPropsRaw &
  InputElementProps;

export const TextField: React.FunctionComponent<TextFieldProps> = ({
  theme,
  value,
  onChange,
  labelHidden,
  ...props
}: TextFieldProps) => {
  const [hasFocus, setFocus] = React.useState(false);

  const {
    isReadOnly,
    isDirty,
    pollute,
    clean,
    elementRef,
    id,
    elementProps,
    validationErrors,
  } = useInputElement(
    props.type ?? "text",
    props.name,
    value ?? null,
    props.readOnly ?? null,
    props,
    props.disablePasswordValidation
  );
  const showErrors = isDirty && (validationErrors?.length ?? 0) > 0;
  const containerRef = React.useRef();
  useInsideClick(containerRef, () => setFocus(true), []);
  useOutsideClick(containerRef, [() => setFocus(false)]);

  const handleOnBlur = () => {
    pollute();
    setFocus(false);
  };

  if (isReadOnly) {
    return <TextFormat>{value}</TextFormat>;
  } else {
    return (
      <InputContainer
        hasContent={value != "" && value != undefined}
        state={
          showErrors
            ? hasFocus
              ? "errorFocus"
              : "error"
            : hasFocus
            ? "focus"
            : "blur"
        }
        {...props}
        forId={props.name}
        label={props.label}
        theme={theme}
        dirty={isDirty}
        required={props.required}
        disabled={props.disabled}
        validationErrors={validationErrors}
        ref={containerRef}
        labelHidden={labelHidden}
      >
        <sc.StyledTextField
          {...props}
          id={id}
          customWidth={
            props.size && InputFieldWidthDefinition[props.size]["textField"]
          }
          ref={elementRef}
          type={props.type === "password" ? "password" : "text"}
          borderFocusColor={Theme[theme ?? "lila"].secondary.textColor}
          hasError={showErrors}
          onFocus={() => setFocus(true)}
          onBlur={handleOnBlur}
          value={value}
          onChange={onChange}
          elementProps={elementProps}
        />
      </InputContainer>
    );
  }
};
