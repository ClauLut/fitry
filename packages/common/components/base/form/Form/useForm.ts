import * as React from "react";
import { ValidationErrorInformation, ValidationErrors } from "../../../../util/Types";
import { FormProps } from "./FormTypes";

  
  type errorMessagesReducerAction = {
    action: "add" | "remove";
    content: ValidationErrorInformation;
  };

export const useForm = (props: FormProps) => {
    const [readOnly, setReadOnly] = React.useState(false);
    //const [errorMessages, setCurrentErrorMessages] = React.useState<Array<ValidationErrorInformation>>([]);
    const [errorMessages, setCurrentErrorMessages] = React.useReducer<
    React.Reducer<ValidationErrorInformation[], errorMessagesReducerAction>
  >((prevState, action) => {
    if (action.action === "add") {
      const newFiltered = [...prevState].filter((item) => item.id !== action.content.id);
      return [...newFiltered, action.content];
    } else if (action.action === "remove") {
      return [...prevState].filter((item) => item.id !== action.content.id);
    }
    return prevState;
  }, []);
    const triggerSubmit = () => {
        if(props.onSubmit) {
            props.onSubmit();
        }
    }
    const setErrorMessages = (id: string, inputHasErrors: boolean, validationErrors?: ValidationErrors, isDirty?: boolean) => {
        if(errorMessages.length > 0 && validationErrors && inputHasErrors) {
            setCurrentErrorMessages({action: "add", content: {id: id, errors: validationErrors}});
        } else if(validationErrors && inputHasErrors){
            setCurrentErrorMessages({action: "add", content: {id: id, errors: validationErrors}});
        } else if (!inputHasErrors) {
            if(errorMessages.find((error) => error.id == id)) {
                setCurrentErrorMessages({action: "remove", content: {id: id, errors: validationErrors ?? []}});
            }
        }
    }

    React.useEffect(() => {
        const isValid = errorMessages && errorMessages.length > 0 ? false : true;
        props.onValidationChange && props.onValidationChange(isValid);
    }, [errorMessages])
    
    return {
        readOnly,
        setReadOnly,
        errorMessages,
        setErrorMessages,
        triggerSubmit
    }
};