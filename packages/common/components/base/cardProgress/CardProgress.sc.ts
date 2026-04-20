import styled from "styled-components";
import { Colors } from "../../../util/Colors";
import { BORDER_RADIUS_CONTAINER } from "../../../util/Styles";
import { Icon } from "../../essentials/icon/Icon";
import { View } from "../../essentials/view/View";

export const ProgressCardContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
`;

export const StyledTimeContainer = styled(View)`
  display: flex;
  flex-direction: row;
`;

export const StyledClockIcon = styled(Icon)`
  margin-right: 0.4rem;
`;

export const StyledLogCard = styled(View)`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  background-color: ${Colors.Grey100};
  min-width: 150px;
  padding: 1rem;
  border-radius: ${BORDER_RADIUS_CONTAINER};
`;

export const StyledSetRow = styled(View)`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
`;

export const StyledTextArrowContainer = styled(View)`
    display: flex;
    flex-direction: row;
    gap: 0.2rem;
`;

export const StyledArrowContainer = styled(View)`
    display: flex;
    flex-direction: row;
    align-items: center;
`;