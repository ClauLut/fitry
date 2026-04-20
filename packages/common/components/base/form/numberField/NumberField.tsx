import * as React from "react";
import { Theme, Themes } from "../../../../util/Colors";
import { InputElementProps } from "@monorepo/common/util/Types";
import { InputFieldPropsRaw } from "../../../essentials/inputfield/InputFieldProps";
import { TextFormat } from "../../textFormat/TextFormat";
import { InputContainer } from "../inputContainer/InputContainer";
import { useInputElement } from "../inputContainer/useInputElement";
import * as sc from "./NumberField.sc";
import { useInsideClick } from "../../../../util/hooks/useInsideClick";
import { useOutsideClick } from "../../../../util/hooks/useOutsideClick";

export type NumberFieldProps = {
  value?: number | string;
  onChange: (newVal: number | string | undefined) => void;
  theme?: Themes;
  label: string;
  labelHidden?: boolean;
  hideErrorMessage?: boolean;
} & InputFieldPropsRaw &
  InputElementProps;

export const NumberField: React.FunctionComponent<NumberFieldProps> = ({
  theme,
  value,
  onChange,
  hideErrorMessage,
  ...props
}: NumberFieldProps) => {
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
    "number",
    props.name,
    value ?? null,
    props.readOnly ?? null,
    props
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
        labelHidden={props.labelHidden}
        hasContent={value != null && value != undefined}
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
        hideErrorMessage={hideErrorMessage}
      >
        <sc.StyledNumberField
          {...props}
          id={id}
          ref={elementRef}
          type={"number"}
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
