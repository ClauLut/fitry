import * as React from 'react';
import { StylePropWeb } from '../../../util/StyleProps';
import { SharedInputProps } from '../../../util/Types';


export type InputFieldPropsRaw = {
   onInput?: React.FormEventHandler<HTMLInputElement | HTMLTextAreaElement>;
} & StylePropWeb
& SharedInputProps;

