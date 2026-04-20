import * as React from "react";
import { Theme, Themes } from "@monorepo/common/util/Colors";
import { InputElementProps } from "@monorepo/common/util/Types";
import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { TextFormat } from "../../textFormat/TextFormat";
import { InputContainer } from "../inputContainer/InputContainer";
import { useInputElement } from "../inputContainer/useInputElement";
import * as sc from "./TextArea.sc";
import { useInsideClick } from "@monorepo/common/util/hooks/useInsideClick";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { InputFieldWidthDefinition } from "../../../../util/Sizes";

export type TextAreaProps = {
  value?: string;
  theme?: Themes;
  label: string;
  onChange: (newVal: string) => void;
} & InputFieldPropsRaw &
  InputElementProps;

export const TextArea: React.FunctionComponent<TextAreaProps> = ({
  theme,
  value,
  onChange,
  ...props
}: TextAreaProps) => {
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
    "text",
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
    if (value === "") {
      setFocus(false);
    }
  };

  if (isReadOnly) {
    return <TextFormat>{value}</TextFormat>;
  } else {
    return (
      <InputContainer
        {...props}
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
        validationErrors={validationErrors}
        forId={props.name}
        label={props.label}
        theme={theme}
        dirty={isDirty}
        required={props.required}
        disabled={props.disabled}
        ref={containerRef}
      >
        <sc.StyledTextArea
          customWidth={
            props.size && InputFieldWidthDefinition[props.size]["textArea"]
          }
          borderFocusColor={Theme[theme ?? "lila"].secondary.textColor}
          hasError={showErrors}
          {...props}
          id={id}
          ref={elementRef}
          type={"textarea"}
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
