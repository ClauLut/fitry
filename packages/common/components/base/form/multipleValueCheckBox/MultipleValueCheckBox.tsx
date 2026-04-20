import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { Theme, Themes } from "@monorepo/common/util/Colors";
import { useAutoComplete } from "@monorepo/common/util/hooks/useAutoComplete";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { InputElementProps } from "@monorepo/common/util/Types";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useInsideClick } from "../../../../util/hooks/useInsideClick";
import { InputFieldWidthDefinition } from "../../../../util/Sizes";
import { Tag } from "../../tag/Tag";
import { TextFormat } from "../../textFormat/TextFormat";
import { CheckBox } from "../checkBox/CheckBox";
import { CustomUserInputField } from "../customUserInputField/CustomUserInputField";
import { InputContainer } from "../inputContainer/InputContainer";
import { useInputElement } from "../inputContainer/useInputElement";
import * as sc from "./MultipleValueCheckBox.sc";

export type MultipleValueCheckBoxProps = {
  value: string | string[];
  onChange: (newValue: string | string[]) => void;
  initialOptionValues?: OptionType[];
  theme?: Themes;
  label: string;
  options: Array<OptionType>;
  withCustomInput?: boolean; //user can type something in and filter the options
  enableSelectAll?: boolean; //enables a select all option
  createCustomTagOnBlur?: boolean; //only available if custom input supported: should the input value be deleted onBlur or should a tag be created with the input?
} & InputFieldPropsRaw &
  InputElementProps;

type ItemProps = {
  id: string;
  index: number;
  option: OptionType;
};

type selectedItemListReducerAction = {
  action: "add" | "remove";
  content: ItemProps;
};

export const MultipleValueCheckBox: React.FunctionComponent<
  MultipleValueCheckBoxProps
> = ({
  theme,
  value,
  onChange,
  initialOptionValues,
  ...props
}: MultipleValueCheckBoxProps) => {
  const { t } = useTranslation();
  const textNoSuggestions = t("common.noSuggestions") ?? "No Suggestions...";
  const [openedOnce, setOpenendOnce] = React.useState<boolean>();
  const [hasFocus, setFocus] = React.useState(false);
  const [userInput, setUserInput] = React.useState<string>();
  const [selectedItemList, selectedItemListReducer] = React.useReducer<
    React.Reducer<ItemProps[], selectedItemListReducerAction>
  >((prevState, action) => {
    if (action.action === "add") {
      return [...prevState, action.content];
    } else if (action.action === "remove") {
      return [...prevState].filter((item) => item.id !== action.content.id);
    }
    return prevState;
  }, []);
  const [open, setOpen] = React.useState<boolean>(false);
  const optionList = useAutoComplete(
    props.options,
    userInput ?? "",
    props.withCustomInput ?? false
  );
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
    Array.isArray(value)
      ? value.length != 0
        ? value[0]
        : null
      : value || null,
    props.readOnly ?? null,
    props
  );
  const showErrors = isDirty && (validationErrors?.length ?? 0) > 0;

  const inputRef = React.useRef();
  const containerRef = React.useRef();
  const popupRef = React.useRef<HTMLElement | null>(null);
  const inputField = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (initialOptionValues) {
      initialOptionValues.forEach((valueItem) => {
        const length = selectedItemList.length;
        const foundOption = optionList.find(
          (item) => item.value == valueItem.value
        );
        if (foundOption) {
          selectedItemListReducer({
            action: "add",
            content: {
              index: length,
              option: foundOption,
              id: valueItem.label + "-option-item-id-" + valueItem.value,
            },
          });
        } else {
          selectedItemListReducer({
            action: "add",
            content: {
              index: length,
              option: valueItem,
              id: valueItem.label + "-option-item-id-" + valueItem.value,
            },
          });
        }
      });
    }
  }, [initialOptionValues]);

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

  const handleInsideClick = () => {
    setOpen(!open);
    if (!openedOnce) {
      setOpenendOnce(true);
    }
  };

  useOutsideClick(inputRef, [() => setOpen(false), handlePollute]);
  useInsideClick(containerRef, handleInsideClick, [], customCheck);

  const getIsChecked = React.useMemo(() => {
    const isChecked = (currentItem: ItemProps) => {
      return selectedItemList.find((item) => item.id === currentItem.id)
        ? true
        : false;
    };
    return { isChecked };
  }, [selectedItemList]);

  const handleOnBlur = () => {
    pollute();
    setFocus(false);
  };

  const handleEnterClick = (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      event.preventDefault();
      createCustomTagOnBlur();
    }
  };

  React.useEffect(() => {
    const resultingList = selectedItemList.map((item) => {
      return item.option.value;
    });
    onChange(resultingList);
  }, [selectedItemList]);

  React.useEffect(() => {
    if (props.createCustomTagOnBlur && inputField.current) {
      inputField.current.addEventListener("keypress", handleEnterClick);
      return () => {
        inputField.current?.removeEventListener("keypress", handleEnterClick);
      };
    }
  }, [selectedItemList, props.withCustomInput, userInput]);

  const addValue = (newVal: ItemProps) => {
    selectedItemListReducer({
      action: "add",
      content: newVal,
    });
  };

  const removeValue = (removeVal: ItemProps) => {
    selectedItemListReducer({
      action: "remove",
      content: removeVal,
    });
  };

  const selectAll = () => {
    const resultArray = Array.isArray(value) ? value : [value];
    optionList.forEach((option, index) => {
      const currentItem = {
        id: option.label + "-option-item-id-" + option.value,
        index: index,
        option: option,
      };
      if (!selectedItemList.find((item) => item.id === currentItem.id)) {
        selectedItemListReducer({
          action: "add",
          content: currentItem,
        });
        resultArray.push(currentItem.option.value);
      }
    });
  };

  const removeAll = () => {
    const resultArray = Array.isArray(value) ? value : [value];
    optionList.forEach((option, index) => {
      const currentItem = {
        id: option.label + "-option-item-id-" + option.value,
        index: index,
        option: option,
      };
      selectedItemListReducer({
        action: "remove",
        content: currentItem,
      });
      const foundIndex = resultArray.findIndex(
        (item) => item == currentItem.option.value
      );
      if (foundIndex > -1) {
        resultArray.splice(foundIndex, 1);
      }
    });
  };

  const createCustomTagOnBlur = () => {
    if (
      props.createCustomTagOnBlur &&
      userInput != "" &&
      userInput != undefined
    ) {
      const currentItem = {
        id: userInput + "-option-item-id-" + userInput,
        index: selectedItemList.length,
        option: {
          label: userInput,
          value: userInput,
        },
      };
      addValue(currentItem);
      setUserInput(undefined);
    }
  };

  if (isReadOnly) {
    return <TextFormat>{value}</TextFormat>;
  } else {
    return (
      <InputContainer
        ref={containerRef}
        id={"multiple-value-checkbox-container-" + props.name}
        hasContent={value ? value != "" || value.length > 0 : false}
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
      >
        <sc.StyledSelect
          {...props}
          multiple={true}
          options={optionList}
          id={id}
          ref={elementRef}
          type={"text"}
          onFocus={() => setFocus(true)}
          onBlur={handleOnBlur}
          value={value}
          onChange={onChange}
          elementProps={elementProps}
        />
        <sc.StyledView ref={inputRef}>
          <sc.StyledDropDown
            id={"dropdown-" + props.name}
            borderFocusColor={Theme[theme ?? "lila"].secondary.textColor}
            isOpen={open}
            hasError={showErrors}
            customWidth={
              props.size && InputFieldWidthDefinition[props.size]["dropDown"]
            }
          >
            {selectedItemList.map((item, index) => {
              return (
                <Tag
                  key={"tag-item" + index}
                  closeable
                  onClose={() => removeValue(item)}
                  label={item.option.label}
                  value={item.option.value}
                  bgColor={Theme[theme ?? "lila"].secondary.textColor}
                />
              );
            })}
            {props.withCustomInput && (
              <CustomUserInputField
                ref={inputField}
                value={userInput ?? ""}
                onChange={setUserInput}
                onBlur={() => createCustomTagOnBlur()}
                type={"text"}
                labelId={"label-custom-user-input-" + props.name}
                label={"Custom User Input for " + props.label}
                name={props.name}
              />
            )}
            <sc.StyledArrowIcon type="chevronLeft" open={open} />
          </sc.StyledDropDown>
          {open && (
            <sc.StyledPopup
              ref={popupRef}
              id={"popup-" + props.name}
              customWidth={
                props.size && InputFieldWidthDefinition[props.size]["popup"]
              }
            >
              {props.enableSelectAll && (
                <DropDownOption
                  theme={theme ?? "lila"}
                  key={"option-select-all"}
                  addValue={selectAll}
                  setUserInput={setUserInput}
                  label={"Select All"}
                  isChecked={
                    optionList.length != 0 &&
                    optionList.length === selectedItemList.length
                  }
                  removeValue={removeAll}
                />
              )}
              {props.withCustomInput && optionList.length === 0 && (
                <DropDownOption
                  key={"option-no-options"}
                  label={textNoSuggestions}
                  addValue={() => {}}
                  removeValue={() => {}}
                  theme={"lila"}
                  isChecked={false}
                  setUserInput={setUserInput}
                  disabled={true}
                />
              )}
              {optionList.map((option, index) => {
                const currentItem = {
                  id: option.label + "-option-item-id-" + option.value,
                  index: index,
                  option: option,
                };

                return (
                  <DropDownOption
                    theme={theme ?? "lila"}
                    key={"option-" + option.value}
                    addValue={() => addValue(currentItem)}
                    setUserInput={setUserInput}
                    label={option.label}
                    isChecked={getIsChecked.isChecked(currentItem)}
                    removeValue={() => removeValue(currentItem)}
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
  label: string;
  addValue: () => void;
  removeValue: () => void;
  theme: Themes;
  isChecked: boolean;
  setUserInput: React.Dispatch<React.SetStateAction<string | undefined>>;
  disabled?: boolean;
};

export const DropDownOption: React.FunctionComponent<DropDownOptionProps> = ({
  label,
  addValue,
  theme,
  isChecked,
  removeValue,
  setUserInput,
  disabled,
}: DropDownOptionProps) => {
  const [checked, setChecked] = React.useState<boolean>(isChecked);

  React.useEffect(() => {
    setChecked(isChecked);
  }, [isChecked]);

  const handleClick = () => {
    if (!disabled) {
      if (checked) {
        removeValue();
      } else {
        addValue();
        setUserInput("");
      }
      setChecked(!checked);
    }
  };

  return (
    <sc.StyledOptionItem onClick={handleClick}>
      {!disabled && (
        <CheckBox
          onChange={() => setChecked(!checked)}
          type={"checkbox"}
          checked={checked}
          setIsChecked={setChecked}
          theme={theme}
          labelId={"checkbox-label"}
          label={label}
          name={"checkbox-item-" + label}
        />
      )}
      {disabled && <TextFormat type={"smallRegular"}>{label}</TextFormat>}
    </sc.StyledOptionItem>
  );
};
