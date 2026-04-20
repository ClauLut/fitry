import * as React from "react";
import { ValidationErrorInformation, ValidationErrors } from "@monorepo/common/util/Types";

export type FormProps = React.PropsWithChildren<{
    readOnly?: boolean;
    onValidationChange?: (isValid: boolean) => void;
    onErrorMessageChange?: (obj: Object) => void;
    onSubmit?: () => void;
}>;


export type FormContextType = {
    readOnly?: boolean;
    errorMessages?: Array<ValidationErrorInformation>;
    setErrorMessages?: (id: string, hasErrors: boolean, validationErrors?: ValidationErrors, isDirty?: boolean) => void;
    setReadOnly?: (readOnly: boolean) => void;
    triggerSubmit?: () => void;
}
export const FormContext = React.createContext<FormContextType | undefined>(undefined);