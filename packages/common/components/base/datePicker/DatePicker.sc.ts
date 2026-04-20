import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { CARD_STYLES } from "@monorepo/common/util/Styles";


export const Root = styled(View)`
    position: relative;
    .rdp {
        --rdp-accent-color: ${Colors.Green500};
        --rdp-background-color: ${Colors.White};
        color: ${Colors.Grey500};
    }
`;

export const DayPickerContainer = styled(View)`
    position: absolute;
    bottom: 100px;
    left: 0;
    padding: 20px;
    box-shadow: 0 2px 10px  ${Colors.Grey200};
    z-index: 2;
    background-color: ${Colors.White};
    border: ${CARD_STYLES.border};
    border-radius: ${CARD_STYLES.borderRadius};
`;
