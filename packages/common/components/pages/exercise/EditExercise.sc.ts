import { TextFormat } from '@monorepo/common/components/base/textFormat/TextFormat';
import styled from 'styled-components';
import { TRAINING_CREATE_CONTAINER, TRAINING_OVERVIEW_CONTAINER } from '../../../util/Styles';
import { Form } from '../../base/form/Form/Form';
import { MultipleValueCheckBox } from '../../base/form/multipleValueCheckBox/MultipleValueCheckBox';
import { TextField } from '../../base/form/textField/TextField';
import { Link } from '../../essentials/link/Link';
import { View } from '../../essentials/view/View';

type StyledDivProps = {
    bgColor: boolean
}
  
export const StyledDiv = styled(View)<StyledDivProps>`
    font-weight: bold;
    ${TRAINING_CREATE_CONTAINER}
`;


export const StyledSelectContainer = styled(View)`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 1rem;
`;

export const StyledSelectItem = styled(View)`
    gap: 1rem;
    display: flex;
    flex-direction: row;
    width: 100%;
    justify-content: start;
    align-items: center;
`;

export const StyledLink = styled(Link)`
    background: none;
    border: none;
`;

export const StyledTextFormat = styled(TextFormat)`
    text-align: center;
`;

export const StyledForm = styled(Form)`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export const StyledRoot = styled(View)`
  ${TRAINING_OVERVIEW_CONTAINER}
`;

export const StyledHeadingTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: start;
  overflow-wrap: anywhere;
  margin-bottom: 1rem;
  width: 100%;
`;

export const StyledRowContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;


export const StyledHeadingContainer = styled(View)`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: "start";
`

export const StyledTextField = styled(TextField)`
    width: 100%;
`

export const StyledMultipleValueCheckbox = styled(MultipleValueCheckBox)`
    width: 100%;
`


export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: 0.5rem;
`