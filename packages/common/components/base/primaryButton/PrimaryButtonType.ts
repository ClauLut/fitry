import { Themes } from "../../../util/Colors";
import { ButtonSize } from "../../../util/Sizes";
import { ButtonProps } from "../../essentials/button/ButtonProps";


export type ButtonStateType = "primary" | "secondary" | "disabled" | "warning";

export type PrimaryButtonType = {
    text: string;
    type: ButtonStateType;
    size: ButtonSize;
    theme: Themes;
  } & ButtonProps;