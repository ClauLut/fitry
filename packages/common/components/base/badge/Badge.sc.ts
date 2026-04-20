import styled from "styled-components";
import { Colors } from "../../../util/Colors";
import { BORDER_RADIUS_CONTAINER, BORDER_THIN_STYLES } from "../../../util/Styles";
import { View } from "../../essentials/view/View";
import { BadgeCollection, BadgeProps } from "./BadgeType";


export const StyledBadge = styled(View)<BadgeProps>`
  background-color: ${(props) => BadgeCollection[props.type]};
  border: ${(props) => props.type === "subtle" ? BORDER_THIN_STYLES : "1px solid " + BadgeCollection[props.type]};
  border-radius: ${BORDER_RADIUS_CONTAINER};
  color: ${(props) => props.type === "lila" ? Colors.LilaText :  Colors.Grey500};
  width: fit-content;
  line-height: 0px;
  padding: 0.2px 15px;
  height: fit-content;
`;

export const StyledNumberContainer = styled(View)`
    display: flex;
    align-items: center;
    justify-content: center;
`;

type StyledContainerProps = {
  color: string,
}


export const StyledContainer = styled(View)<StyledContainerProps>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 1.2rem;
    border-radius: 1rem;
    width: 1.2rem;
    background-color: ${props => props.color};
`;

