import { View } from "@monorepo/common/components/essentials/view/View";
import styled from "styled-components";
import { TRAINING_OVERVIEW_CONTAINER } from "../../../util/Styles";
import { MultipleValueCheckBox } from "../../base/form/multipleValueCheckBox/MultipleValueCheckBox";
import { TextFormat } from "../../base/textFormat/TextFormat";

export const StyledRoot = styled(View)`
  ${TRAINING_OVERVIEW_CONTAINER}
`;

export const StyledHeadingTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: start;
  overflow-wrap: anywhere;
  width: 100%;
`;
type StyledHeadingContainerProps = {
    editMode?: boolean;
}

export const StyledHeadingContainer = styled(View)<StyledHeadingContainerProps>`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: "start";
`

export const StyledMultipleValueCheckbox = styled(MultipleValueCheckBox)`
    width: 100%;
`

export const StyledTextFormat = styled(TextFormat)`
    text-align: center;
`

export const StyledSelectContainer = styled(View)`
    display: flex;
    flex-direction: row;
    width: 300px;
    gap: 1rem;
`;

export const StyledSelectItem = styled(View)`
    gap: 1rem;
    display: flex;
    flex-direction: row;
    justify-content: start;
    align-items: center;
`;

