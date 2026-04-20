import React from "react";
import {
  InputElementProps,
  InputType,
  ValidationErrors,
} from "@monorepo/common/util/Types";
import { FormContext } from "@monorepo/common/components/base/form/Form/FormTypes";
import validator from "validator";
import i18next from "@monorepo/common/i18n/i18n";

type InputValidationProps = {
  minLength?: number;
  maxLength?: number;
  minNumber?: number;
  maxNumber?: number;
  max?: number;
  min?: number;
  pattern?: string;
  customValidation?: (
    object: string | number | Date | null
  ) => ValidationErrors;
} & InputElementProps;

const StringValidation = (
  errors: ValidationErrors,
  value: string,
  { pattern, ...props }: InputValidationProps
) => {
  if (props.minLength && value.length < props.minLength) {
    errors.push({
      error: "MIN_LENGTH",
      errorMessage:
        (i18next.t("common.errorMessages.minLengthOf") ??
          "Input value must have a minimum length of ") + props.minLength,
    });
  }
  if (props.maxLength && value.length > props.maxLength) {
    errors.push({
      error: "MAX_LENGTH",
      errorMessage:
        (i18next.t("common.errorMessages.maxLengthOf") ??
          "Input value must have a maximum length of ") + props.maxLength,
    });
  }
  if (props.required && value.length == 0) {
    errors.push({
      error: "REQUIRED",
      errorMessage: i18next.t(
        "common.errorMessages.isRequired" ?? "Input is required."
      ),
    });
  }
  if (value && pattern) {
    const matcher = Array.isArray(pattern) ? pattern[0] : pattern;
    if (!value.match(matcher)) {
      errors.push({
        error: "PATTERN",
        errorMessage: i18next.t(
          "common.errorMessages.doesNotMatchPattern" ??
            "Input does not match the pattern"
        ),
      });
    }
  }
};

const NumberValidation = (
  errors: ValidationErrors,
  value: number,
  props: InputValidationProps
) => {
  if (props.min && value < props.min) {
    errors.push({
      error: "MIN",
      errorMessage:
        (i18next.t("common.errorMessages.minValueOf") ??
          "Input value has a minimum value of ") + props.min,
    });
  }
  if (props.max && value > props.max) {
    errors.push({
      error: "MAX",
      errorMessage:
        (i18next.t("common.errorMessages.maxValueOf") ??
          "Input value has a maximum value of ") + props.max,
    });
  }
};

const NumericValidation = (errors: ValidationErrors, value: string) => {
  if (!validator.isNumeric(value)) {
    errors.push({
      error: "NUMERIC",
      errorMessage:
        i18next.t("common.errorMessages.mustBeNumeric") ??
        "Input value must be numeric",
    });
  }
};

const EmailValidation = (errors: ValidationErrors, value: string) => {
  if (!validator.isEmail(value, { allow_display_name: true })) {
    errors.push({
      error: "EMAIL",
      errorMessage:
        i18next.t("common.errorMessages.existingEmail") ??
        "Please use an existing email address",
    });
  }
};

const PasswordValidation = (errors: ValidationErrors, value: string) => {
  if (
    !validator.isStrongPassword(value, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  ) {
    errors.push({
      error: "PASSWORD",
      errorMessage:
        i18next.t("common.errorMessages.strongerPassword") ??
        "Please use a stronger password",
    });
  }
};

export const useInputElement = (
  type: InputType,
  name: string,
  value: string | Date | null | number,
  readOnly: boolean | null,
  props: InputValidationProps,
  disablePasswordValidation?: boolean
) => {
  const formContext =
    React.useContext(FormContext); /*TODO: add form context to <Form> element*/
  const [isDirty, setIsDirty] = React.useState<boolean>(false);
  const [currentElement, setCurrentElement] = React.useState(null);
  const id = "input_" + name.replace(" ", "_") + "_field";

  const validationErrors = React.useMemo(() => {
    const errors: ValidationErrors = [];

    if (value) {
      if (type == "password" && !disablePasswordValidation) {
        PasswordValidation(errors, value.toString());
      }
      if (type == "email") {
        EmailValidation(errors, value.toString());
      }
      if (typeof value === "string") {
        StringValidation(errors, value, props);
      }
      if (type == "number") {
        NumericValidation(errors, value.toString());
        if (typeof value === "number") {
          NumberValidation(errors, value, props);
        } else if (typeof value === "string") {
          NumberValidation(errors, parseFloat(value), props);
        }
      }
      if (props.customValidation) {
        const customErrors = props.customValidation(value);
        if (customErrors.length > 0) {
          customErrors.forEach((curr) => errors.push(curr));
        }
      }
    } else if (props.required && (value == null || value == "")) {
      errors.push({
        error: "REQUIRED",
        errorMessage:
          props.label + i18next.t("common.errorMessages.isRequiredLabel") ??
          " is required",
      });
    }
    return errors;
  }, [value, props.required, props.maxLength, props.maxLength, props.pattern]);

  const hasErrors = isDirty && (validationErrors?.length ?? 0) > 0;

  React.useEffect(
    () => {
      if (currentElement && isDirty) {
        if (validationErrors && validationErrors.length > 0) {
          //currentElement.setCustomValidity()
        }
      }
    },
    [
      /*TODO: add deps*/
    ]
  );

  React.useEffect(() => {
    if (formContext && formContext.setErrorMessages) {
      formContext.setErrorMessages(
        id,
        validationErrors.length > 0,
        validationErrors,
        isDirty
      );
    }
  }, [validationErrors, isDirty]);

  return {
    isReadOnly: readOnly ?? formContext?.readOnly ?? false,
    isDirty: isDirty,
    pollute: () => setIsDirty(true),
    clean: () => setIsDirty(false),
    elementRef: setCurrentElement,
    id: id,
    elementProps: {
      "aria-invalid": hasErrors ?? false,
      "aria-errormessage": hasErrors ? id + "_error_message" : undefined,
    },
    validationErrors: validationErrors,
  };
};
