import styled from "styled-components";
import { Colors } from "@monorepo/common//util/Colors";
import { BORDER_RADIUS_CONTAINER, BORDER_THIN_STYLES } from "@monorepo/common/util/Styles";
import { View } from "@monorepo/common/components/essentials/view/View";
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
  cursor: pointer;
`;
