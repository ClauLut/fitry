import { InputSize } from "./Sizes";

const TrainingTypes = ["sequential", "weekdays"];

export type TrainingType = typeof TrainingTypes[number];


export const Days = [
    {short: "common.days.monday.short", long: "common.days.monday.long"},
    {short: "common.days.tuesday.short", long: "common.days.tuesday.long"},
    {short: "common.days.wednesday.short", long: "common.days.wednesday.long"},
    {short: "common.days.thursday.short", long: "common.days.thursday.long"},
    {short: "common.days.friday.short", long: "common.days.friday.long"},
    {short: "common.days.saturday.short", long: "common.days.saturday.long"},
    {short: "common.days.sunday.short", long: "common.days.sunday.long"},
]

const InputTypes = ["checkbox", "date", "email", "file", "hidden", "number", "password", "radio", "range", "text", "url", "textarea"];
export type InputType = typeof InputTypes[number];

export type InputElementProps = {
    label: string;
    name: string;
    disabled?: boolean;
    required?: boolean;
}

export type SharedInputProps = {
    id?: string;
    type?: InputType;
    checked?: boolean;
    accept?: string;
    alt?: string;
    autoComplete?: string;
    autoFocus?: boolean;
    height?: string;
    max?: number;
    maxLength?: number;
    min?: number;
    minLength?: number;
    multiple?: boolean;
    onInvalid?: () => void;
    onSelect?: () => void;
    onBlur?: () => void;
    onFocus?: () => void;
    onClick?: () => void;
    pattern?: string;
    placeholder?: string;
    readOnly?: boolean;
    required?: boolean;
    size?: InputSize;
    src?: string;
    step?: string;
    width?: string;
    defaultValue?: string;
    labelId: string;
    elementProps?: {
        "aria-invalid": boolean;
        "aria-errormessage": string | undefined;
    },
    numberOfLines?: number;
}

export type ValidationError = {
    errorMessage: string,
    error: string
}

export type ValidationErrors = Array<ValidationError | undefined>

export type ValidationErrorInformation = {
    id: string;
    errors: ValidationErrors
}

const InputStyleStates = ["focus","blur","error", "errorFocus"];
export type InputStyleState = typeof InputStyleStates[number];


export type UpdateDataItem = {
    updateObject: Object,
    id: number
}

export type WorkoutData = {
    workout_index: number | null;
    workout_color: string;
  };

const Languages = ["en", "de"];
export type LanguageType = typeof Languages[number];

export const Breakpoints = {
   S: 430,
   M: 770,
   L: 1180,
}

const PostingTypes = ["photo", "before_after", "status"];
export type PostingType = typeof PostingTypes[number];

