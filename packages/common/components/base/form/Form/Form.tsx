import * as React from "react";
import { View } from "@monorepo/common/components/essentials/view/View";
import { FormContext, FormProps } from "./FormTypes";
import { useForm } from "./useForm";

export const Form: React.FunctionComponent<FormProps> = ({children, ...props}: FormProps) => {
    const {readOnly,setReadOnly,errorMessages,setErrorMessages,triggerSubmit} = useForm(props);
    
    return (
        <View>
            <FormContext.Provider value={{
                readOnly,
                setReadOnly,
                errorMessages,
                setErrorMessages,
                triggerSubmit
            }}>
                {children}
            </FormContext.Provider>
        </View>
    );
};