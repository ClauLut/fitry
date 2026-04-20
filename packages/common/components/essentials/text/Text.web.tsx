import * as React from "react";
import { Textformats } from '../../../util/Typography';

export type TextProps = React.PropsWithChildren<{
    className?: string,
    textFormat?: Textformats
}>;

export const Text = (({children, className, textFormat}: TextProps) => {
    return (
        <>
            {textFormat == Textformats.Body && <p className={className}>{children}</p>}
            {textFormat == Textformats.Heading && <h1 className={className}>{children}</h1>}
            {textFormat == Textformats.SubHeading1 && <h2 className={className}>{children}</h2>}
            {textFormat == Textformats.SubHeading2 && <h3 className={className}>{children}</h3>}
            {textFormat == Textformats.Display && <p className={className}>{children}</p>}
        </>
    )
})
