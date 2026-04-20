import { InputFieldPropsRaw } from "@monorepo/common/components/essentials/inputfield/InputFieldProps";
import { InputElementProps } from "@monorepo/common/util/Types";
import * as React from "react";
import * as sc from "./CustomUserInputField.sc";

type CustomUserInputField = {
  onChange: (newVal: string) => void;
  value: string;
} & InputFieldPropsRaw &
  InputElementProps;

export const CustomUserInputField = React.forwardRef<any, CustomUserInputField>(
  (props: CustomUserInputField, forwardRef) => {
    return (
      <sc.StyledView ref={forwardRef}>
        <sc.StyledLabel id={props.labelId} forId={props.name}>
          {props.label}
        </sc.StyledLabel>
        <sc.StyledInputField {...props} autoComplete={"off"} />
      </sc.StyledView>
    );
  }
);
