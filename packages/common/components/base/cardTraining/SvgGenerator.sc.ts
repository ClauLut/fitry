import styled from "styled-components";
import { Circle } from "@monorepo/common/components/essentials/circle/Circle";


type StyledProgressProps = {
    color: string;
    strokeDasharray: number;
    strokeDashoffset: number;
}

export const StyledCircleBackground = styled(Circle)`
  fill: none;
`;

export const StyledCircleProgress = styled(Circle)<StyledProgressProps>`
  fill: none;
  stroke: ${(props) => props.color};
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: ${(props) => props.strokeDasharray};
  stroke-dashoffset: ${(props) => props.strokeDashoffset}
`;


