import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { Colors, Theme, Themes } from "@monorepo/common/util/Colors";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { InputElementProps } from "@monorepo/common/util/Types";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useAutoCompleteUser } from "@monorepo/common/util/hooks/useAutoComplete";
import { useInsideClick } from "@monorepo/common/util/hooks/useInsideClick";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { InputFieldWidthDefinition } from "@monorepo/common/util/Sizes";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { CustomUserInputField } from "@monorepo/common/components/base/form/customUserInputField/CustomUserInputField";
import { InputContainer } from "@monorepo/common/components/base/form/inputContainer/InputContainer";
import { useInputElement } from "@monorepo/common/components/base/form/inputContainer/useInputElement";
import * as sc from "./UserSearchField.sc";
import { useClient } from "react-supabase";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export type UserOptionType = {
  username?: string;
  profileImageUrl?: string;
  role?: string;
} & OptionType;

export type DropDownProps = {
  theme?: Themes;
  label: string;
  options: Array<UserOptionType>;
  onChange?: (newVal: string) => void;
  value: string;
} & InputFieldPropsRaw &
  InputElementProps;

const findOptionLabel = (value: string, options: Array<UserOptionType>) => {
  return options.find((option) => option.value == value)?.label;
};

const findOptionValue = (value: string, options: Array<UserOptionType>) => {
  return options.find((option) => option.label == value)?.value;
};

export const UserSearchField: React.FunctionComponent<DropDownProps> = ({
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
  const withCustomInput = true;
  const {
    isReadOnly,
    isDirty,
    pollute,
    elementRef,
    id,
    elementProps,
    validationErrors,
  } = useInputElement(
    "text",
    props.name,
    value == "" ? null : value,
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

  const optionList = useAutoCompleteUser(
    props.options,
    label ?? "",
    withCustomInput ?? false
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
            {withCustomInput && (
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
            {!withCustomInput && (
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
              {withCustomInput && optionList.length === 0 && (
                <DropDownOption
                  key={"option-no-options"}
                  clickable={false}
                  close={() => setOpen(false)}
                  setValue={onChange}
                  value={"No Suggestions..."}
                  label={textNoSuggestions}
                  isNoSuggestions
                />
              )}
              {optionList &&
                value != "" &&
                optionList.map((option, index) => {
                  return (
                    <DropDownOption
                      key={"option-" + option.label + index}
                      close={() => setOpen(false)}
                      setValue={onChange}
                      value={option.value}
                      label={option.label}
                      username={option.username}
                      profileImageUrl={option.profileImageUrl}
                      role={option.role}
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
  profileImageUrl?: string;
  role?: string;
  username?: string;
  isNoSuggestions?: boolean;
};

export const DropDownOption: React.FunctionComponent<DropDownOptionProps> = ({
  label,
  value,
  setValue,
  close,
  clickable = true,
  profileImageUrl,
  role,
  username,
  isNoSuggestions,
}: DropDownOptionProps) => {
  const { fetchProfileImage } = useProfileDatabase();
  const [profileImage, setProfileImage] = React.useState<string>(
    role === "gymgroup_owner"
      ? ImageDefinitions.placeholderGymGroup
      : ImageDefinitions.placeholderFitFriend
  );

  React.useEffect(() => {
    if (profileImageUrl) {
      fetchProfileImage(profileImageUrl).then((res) => {
        if (res.data) {
          blobToBase64(res.data).then((base64Res) => {
            if (typeof base64Res == "string") {
              setProfileImage(base64Res);
            }
          });
        }
      });
    }
  }, [profileImageUrl]);

  const handleClick = () => {
    if (clickable && setValue) {
      setValue(value);
      close();
    }
  };
  return (
    <sc.StyledOptionItem clickable={clickable} onClick={handleClick}>
      <sc.StyledTextContainer>
        {!isNoSuggestions && (
          <sc.StyledImageCropper>
            <sc.StyledProfileImage
              src={profileImage}
              alt={label + "-profile-image"}
            />
          </sc.StyledImageCropper>
        )}
        <TextFormat type={"smallRegular"}>{label}</TextFormat>

        {username && role === "gymgroup_owner" ? (
          <Badge text={`@${username}`} type={"yellow"}></Badge>
        ) : (
          username && (
            <TextFormat type={"fullName"} customColor={Colors.GreenText}>
              @{username}
            </TextFormat>
          )
        )}
      </sc.StyledTextContainer>
      {clickable && <Icon type="chevronRightGrey200" size="xs" />}
    </sc.StyledOptionItem>
  );
};
