import React, { AriaRole, MouseEventHandler, PropsWithChildren } from "react";
import { StylePropWeb } from "../../../util/StyleProps";

export type ViewProps = PropsWithChildren<{
  id?: string;
  role?: AriaRole;
  onClick?: MouseEventHandler<HTMLDivElement> | undefined;
}> &
  StylePropWeb;

export const View = React.forwardRef<any, ViewProps>(
  (props: ViewProps, forwardedRef) => {
    return (
      <div
        className={props.className}
        ref={forwardedRef}
        role={props.role}
        id={props.id}
        onClick={props.onClick}
      >
        {props.children}
      </div>
    );
  }
);
