import { FocusEventHandler, MouseEventHandler, PropsWithChildren } from "react";
import { IconType } from "../../../util/Icons";
import { StylePropWeb } from "../../../util/StyleProps";

export type ButtonProps = PropsWithChildren<{
    id?: string;
    text?: string;
    icon?: IconType;
    onClick?: () => void;
    onFocus?: FocusEventHandler<HTMLButtonElement> | undefined;
    onBlur?: FocusEventHandler<HTMLButtonElement> | undefined;
    disabled?: boolean;
  }> & StylePropWeb;