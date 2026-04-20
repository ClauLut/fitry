import { View } from '@monorepo/common/components/essentials/view/View';
import styled from 'styled-components';
import { TRAINING_OVERVIEW_CONTAINER } from '../../../util/Styles';
import { Badge } from '../../base/badge/Badge';
import { Link } from '../../essentials/link/Link';

export const StyledLink = styled(Link)`
    background: none;
    border: none;
`;

  
export const StyledBadge = styled(Badge)`
    margin-bottom: 2.5rem;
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

export const StyledMuscleGroupsView = styled(View)`
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.2rem;
`

export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 0.5rem;
`
