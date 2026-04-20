import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";

export const StyledView = styled(View)`
    overflow-y: scroll;
    width: 100%;
    height: 100%;

    // hide scrollbar
    ::-webkit-scrollbar {
        display: none;  /* Safari and Chrome */
    }
    -ms-overflow-style: none;  /* Internet Explorer 10+ */
    scrollbar-width: none;  /* Firefox */
`;