import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { SvgXml } from 'react-native-svg';


type MandatoryIconProps = {
    fill?: string;
}

export const MandatoryIcon: React.FunctionComponent<MandatoryIconProps> = ({fill}: MandatoryIconProps) => {
    const xml = `
    <svg width="8" height="8" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.26576 1.25C7.26576 0.558594 7.82435 0 8.51576 0H9.76576C10.4572 0 11.0158 0.558594 11.0158 1.25V6.75391L15.7814 4.00391C16.379 3.66016 17.1447 3.86328 17.4884 4.46094L18.1134 5.54297C18.4572 6.14062 18.254 6.90625 17.6564 7.25L12.8908 10L17.6564 12.75C18.254 13.0937 18.4572 13.8594 18.1134 14.457L17.4884 15.5391C17.1447 16.1367 16.379 16.3437 15.7814 15.9961L11.0158 13.2461V18.75C11.0158 19.4414 10.4572 20 9.76576 20H8.51576C7.82435 20 7.26576 19.4414 7.26576 18.75V13.2461L2.50013 16C1.90248 16.3438 1.13685 16.1406 0.7931 15.543L0.1681 14.4609C-0.17565 13.8594 0.0274753 13.0977 0.625132 12.75L5.39076 10L0.625132 7.25C0.0274753 6.90234 -0.17565 6.14062 0.1681 5.54297L0.7931 4.46094C1.13685 3.85937 1.90248 3.65625 2.50013 4L7.26576 6.75V1.25Z" fill="${fill ?? Colors.Grey500}"/>
    </svg>
    `
    return (
        <SvgXml xml={xml} width="8"  height="8"/>
    )
}