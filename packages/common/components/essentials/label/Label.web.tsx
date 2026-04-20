import * as React from 'react';
import { PropsWithChildren } from 'react';
import { StylePropWeb } from '../../../util/StyleProps';

export type LabelProps = PropsWithChildren<{
    forId: string;
    id: string;
}> & StylePropWeb;

export const Label: React.FunctionComponent<LabelProps> = (({forId, id, children, className}: LabelProps) => {
    return (
        <label className={className} htmlFor={forId} id={id}>{children}</label>
    )
})