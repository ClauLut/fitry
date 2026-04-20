import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { View } from "@monorepo/common/components/essentials/view/View";
import { TRAINING_CREATE_CONTAINER, TRAINING_OVERVIEW_CONTAINER } from "@monorepo/common/util/Styles";
import styled from "styled-components";


export const StyledBadge = styled(Badge)`
  position: fixed;
  z-index: 500;
  top: 0px;
  transform: translateY(20px);
  transition: transform 1s ease-in;
`;

export const BadgeContainer = styled(View)`
  display: flex;
  justify-content: center;
`;

export const StyledTabContainer = styled(View)`
  ${TRAINING_CREATE_CONTAINER};
`;

export const StyledNotificationsContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  ${TRAINING_OVERVIEW_CONTAINER}
`;
