import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { Theme, Themes } from "@monorepo/common/util/Colors";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { InputElementProps } from "@monorepo/common/util/Types";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useAutoComplete } from "../../../../util/hooks/useAutoComplete";
import { useInsideClick } from "../../../../util/hooks/useInsideClick";
import { InputFieldWidthDefinition } from "../../../../util/Sizes";
import { TextFormat } from "../../textFormat/TextFormat";
import { CustomUserInputField } from "../customUserInputField/CustomUserInputField";
import { InputContainer } from "../inputContainer/InputContainer";
import { useInputElement } from "../inputContainer/useInputElement";
import * as sc from "./DropDown.sc";

export type DropDownProps = {
  theme?: Themes;
  label: string;
  options: Array<OptionType>;
  withCustomInput?: boolean;
  onChange?: (newVal: string) => void;
  value?: string;
} & InputFieldPropsRaw &
  InputElementProps;

const findOptionLabel = (value: string, options: Array<OptionType>) => {
  return options.find((option) => option.value == value)?.label;
};

const findOptionValue = (value: string, options: Array<OptionType>) => {
  return options.find((option) => option.label == value)?.value;
};

export const DropDown: React.FunctionComponent<DropDownProps> = ({
  theme,
  value,
  onChange,
  ...props
}: DropDownProps) => {
  const { t } = useTranslation();
  const textNoSuggestions = t("common.noSuggestions") ?? "No Suggestions...";
  const [hasFocus, setFocus] = React.useState(false);
  const [label, setLabel] = React.useState<string>();
  const [open, setOpen] = React.useState<boolean>(false);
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
  const [openedOnce, setOpenendOnce] = React.useState<boolean>();

  const dropDownRef = React.useRef();
  const containerRef = React.useRef();
  const popupRef = React.useRef<HTMLElement | null>(null);
  const inputField = React.useRef<HTMLElement | null>(null);

  const handleInsideClick = () => {
    setOpen(!open);
    if (!openedOnce) {
      setOpenendOnce(true);
    }
  };

  const customCheck = (target: EventTarget | null) => {
    if (open) {
      if (inputField?.current && popupRef?.current) {
        return (
          !inputField.current?.contains(target as Node) &&
          !popupRef.current?.contains(target as Node)
        );
      } else if (inputField?.current) {
        return !inputField.current?.contains(target as Node);
      } else if (popupRef?.current) {
        return !popupRef.current?.contains(target as Node);
      } else {
        return true;
      }
    }
    return true;
  };

  const handlePollute = () => {
    if (openedOnce) {
      pollute();
    }
  };

  useOutsideClick(dropDownRef, [() => setOpen(false), handlePollute]);
  useInsideClick(containerRef, handleInsideClick, [], customCheck);

  const optionList = useAutoComplete(
    props.options,
    label ?? "",
    props.withCustomInput ?? false
  );

  const handleOnBlur = () => {
    pollute();
    setFocus(false);
  };

  const handleCustomUserInputChange = (newValue: string) => {
    if (onChange) {
      const findValueOption = findOptionValue(newValue, props.options);
      if (findValueOption) {
        onChange(findValueOption);
      } else {
        onChange(newValue);
      }
    }
  };

  React.useEffect(() => {
    const currentLabelToValue = findOptionLabel(value ?? "", optionList);
    setLabel(currentLabelToValue ?? value);
  }, [value]);

  if (isReadOnly) {
    return <TextFormat>{value}</TextFormat>;
  } else {
    return (
      <InputContainer
        hasContent={value != "" && value != undefined}
        state={
          showErrors
            ? hasFocus || open
              ? "errorFocus"
              : "error"
            : hasFocus || open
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
      >
        <sc.StyledSelect
          {...props}
          id={id}
          ref={elementRef}
          type={"text"}
          onFocus={() => setFocus(true)}
          onBlur={handleOnBlur}
          value={value}
          onChange={(newVal: string | string[]) =>
            onChange && onChange(Array.isArray(newVal) ? newVal[0] : newVal)
          }
          elementProps={elementProps}
        />
        <sc.StyledView ref={dropDownRef}>
          <sc.StyledDropDown
            customWidth={
              props.size && InputFieldWidthDefinition[props.size]["dropDown"]
            }
            borderFocusColor={Theme[theme ?? "lila"].secondary.textColor}
            isOpen={open}
            hasError={showErrors}
          >
            {props.withCustomInput && (
              <CustomUserInputField
                value={label ?? ""}
                onChange={handleCustomUserInputChange}
                type={"text"}
                labelId={"label-custom-user-input-" + props.name}
                label={"Custom User Input for " + props.label}
                name={props.name}
                onBlur={handleOnBlur}
                onFocus={() => setFocus(true)}
                ref={inputField}
              />
            )}
            {!props.withCustomInput && (
              <sc.StyledTextFormat type="inputText">
                {label}
              </sc.StyledTextFormat>
            )}
            <sc.StyledArrowIcon type="chevronLeft" open={open} />
          </sc.StyledDropDown>
          {open && (
            <sc.StyledPopup
              ref={popupRef}
              customWidth={
                props.size && InputFieldWidthDefinition[props.size]["popup"]
              }
            >
              {props.withCustomInput && optionList.length === 0 && (
                <DropDownOption
                  key={"option-no-options"}
                  clickable={false}
                  close={() => setOpen(false)}
                  setValue={onChange}
                  value={"No Suggestions..."}
                  label={textNoSuggestions}
                />
              )}
              {optionList.map((option) => {
                return (
                  <DropDownOption
                    key={"option-" + option.value}
                    close={() => setOpen(false)}
                    setValue={onChange}
                    value={option.value}
                    label={option.label}
                  />
                );
              })}
            </sc.StyledPopup>
          )}
        </sc.StyledView>
      </InputContainer>
    );
  }
};

type DropDownOptionProps = {
  value: string;
  label: string;
  setValue?: (newValue: string) => void;
  close: () => void;
  clickable?: boolean;
};

export const DropDownOption: React.FunctionComponent<DropDownOptionProps> = ({
  label,
  value,
  setValue,
  close,
  clickable = true,
}: DropDownOptionProps) => {
  const handleClick = () => {
    if (clickable && setValue) {
      setValue(value);
      close();
    }
  };
  return (
    <sc.StyledOptionItem clickable={clickable} onClick={handleClick}>
      <TextFormat type={"smallRegular"}>{label}</TextFormat>
    </sc.StyledOptionItem>
  );
};
