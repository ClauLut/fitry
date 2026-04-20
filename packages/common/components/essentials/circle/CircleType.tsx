import { PropsWithChildren } from "react";

export type CircleProps = PropsWithChildren<{
    cx?: string;
    cy?: string;
    r?: string;
    strokeWidth?: string;
    transform?: string;
}>;
