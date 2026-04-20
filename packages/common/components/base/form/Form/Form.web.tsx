import * as React from "react";
import { FormContext, FormProps } from "./FormTypes";
import { useForm } from "./useForm";


export const Form: React.FunctionComponent<FormProps> = ({children, ...props}: FormProps) => {
    const {readOnly,setReadOnly,errorMessages,setErrorMessages,triggerSubmit} = useForm(props);

    return (
        <form>
             <FormContext.Provider value={{
                readOnly,
                setReadOnly,
                errorMessages,
                setErrorMessages,
                triggerSubmit
            }}>
                {children}
            </FormContext.Provider>
        </form>
    );
};