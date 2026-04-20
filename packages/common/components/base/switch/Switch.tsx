import * as React from "react";


export interface SwitchProps {
    value: boolean;
    onValueChange: (value: boolean) => void;
    disabled?: boolean;
    text?: string;
}

export const Switch: React.FunctionComponent<SwitchProps> = () => {
    return (
        <></>
    );
};
