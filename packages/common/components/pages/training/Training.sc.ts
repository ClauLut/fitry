import { View } from '@monorepo/common/components/essentials/view/View';
import styled from 'styled-components';
import { TRAINING_OVERVIEW_CONTAINER } from '../../../util/Styles';
import { CARD_STYLES } from '../../../util/Styles';
import { Badge } from '../../base/badge/Badge';
import { Link } from '../../essentials/link/Link';
import { Image } from "@monorepo/common/components/essentials/image/Image";

export const StyledLink = styled(Link)`
    background: none;
    border: none;x
`;

  
export const StyledBadge = styled(Badge)`
   
`;

export const StyledWorkoutContainer = styled(View)`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
`

export const StyledHeadingContainer = styled(View)`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`

export const StyledTrainingViewContainer = styled(View)`
    ${TRAINING_OVERVIEW_CONTAINER}
`
export const StyledButtonContainer = styled(View)`
    margin-top: 1rem;
    max-width: ${CARD_STYLES.maxWidth};
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
`

export const StyledBadgeContainer = styled(View)`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    height: fit-content;
    margin-bottom: 1.5rem;
`
export const StyledImageCropper = styled(View)`
  width: 24px;
  height: 24px;
  position: relative;
  overflow: hidden;
  border-radius: 50%;
`;

export const StyledImage = styled(Image)`
  display: inline;
  margin: 0 auto;
  height: 100%;
  min-width: 100%;
  object-fit: cover;
`;