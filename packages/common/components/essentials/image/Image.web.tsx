import React, {} from 'react';
import { ImageProps } from './ImageProps.web';

export const Image = (({className, ...props}: ImageProps) => {
    return (
        <img className={className} {...props} />
    )
})
