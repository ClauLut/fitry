import * as React from "react";
import { Svg } from "@monorepo/common/components/essentials/svg/Svg";
import * as sc from "./SvgGenerator.sc";



export type SvgGeneratorProps = {
    sequentialDayColors: Array<string>
}

export const SvgGenerator: React.FunctionComponent<SvgGeneratorProps> = ({sequentialDayColors}: SvgGeneratorProps) => {
    const length = sequentialDayColors.length;
    const sqSize = 130;
    const size = 80;
    const percentage = 100 / length;
    const strokeWidth = 10;

    const radius = (size - strokeWidth) / 2;
    const viewBox = `0 0 ${sqSize} ${sqSize}`;
    const dashArray = radius * Math.PI * 2;
    const dashOffset = dashArray - dashArray * percentage / 100;
    const degreeSectionSize = 360 / length;
    const cxCyValue = (sqSize / 2).toString();

    return (
        <Svg
          width={sqSize.toString()}
          height={sqSize.toString()}
          viewBox={viewBox}>
          <sc.StyledCircleBackground
            cx={cxCyValue}
            cy={cxCyValue}
            r={radius.toString()}
            strokeWidth={`${strokeWidth}px`} />
        <sc.StyledCircleProgress
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                color={sequentialDayColors[length-1].toString()}
                cx={cxCyValue}
                cy={cxCyValue}
                r={radius.toString()}
                strokeWidth={`${strokeWidth}px`}
                // Start progress marker at 12 O'Clock
                transform={`rotate(-${degreeSectionSize*(length-1) + 90} ${sqSize / 2} ${sqSize / 2})`}/>
        {sequentialDayColors.map((colorCode, index) => {
            if(index < length-1) {
                return(
                    <sc.StyledCircleProgress
                        key={index}
                        strokeDasharray={dashArray}
                        strokeDashoffset={dashOffset}
                        color={colorCode}
                        cx={cxCyValue}
                        cy={cxCyValue}
                        r={radius.toString()}
                        strokeWidth={`${strokeWidth}px`}
                        // Start progress marker at 12 O'Clock
                        transform={`rotate(-${degreeSectionSize*index + 90} ${sqSize / 2} ${sqSize / 2})`} />)
            }
            })}
      </Svg>
    );
};