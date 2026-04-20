import * as React from 'react';
import { PropsWithChildren } from 'react';
import { StylePropNative } from '../../../util/StyleProps';
import { Text } from '../text/Text';

export type LabelProps = PropsWithChildren<{
    forId: string;
    id: string;
}> & StylePropNative;

export const Label: React.FunctionComponent<LabelProps> = (({id, children, style}: LabelProps) => {
    return (
        <>{/* @ts-ignore*/}
            <Text style={style} id={id}>{children}</Text>
        </>
    )
})