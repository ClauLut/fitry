import styled from "styled-components";
import { InputField } from "@monorepo/common/components/essentials/inputfield/InputField";
import { Label } from "@monorepo/common/components/essentials/label/Label";
import { View } from "@monorepo/common/components/essentials/view/View";

export const StyledLabel = styled(Label)`
    display: none;
`;

export const StyledInputField = styled(InputField)`
    border: none;
    outline: none;
    font-size: 16px;
    width: 100%;
`;

export const StyledView = styled(View)`
    width: 100%;
`;