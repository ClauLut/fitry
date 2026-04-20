import { InputElementProps, SharedInputProps } from "../../../util/Types";

export type SharedSelectProps = {
    multiple?: boolean,
    options: Array<OptionType>,
    value: string | Array<string> | undefined,
    onChange: (newValue: string | Array<string>) => void;
} & SharedInputProps & InputElementProps;

export type OptionType = {
    label: string;
    value: string;
}