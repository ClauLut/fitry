import { Link } from "@monorepo/common/components/essentials/link/Link";
import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { CARD_STYLES } from "@monorepo/common/util/Styles";


export const Root = styled(View)`
    display: flex;
    flex-direction: column;
    height: 100%;
`;

export const SwiperRoot = styled(View)`
    flex: 1;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    
    .swiper {
        display: flex;
        height: 100%;
        overflow: hidden;
    }

    .swiper-wrapper {
        display: flex;
        padding-bottom: 32px;
    }

    .swiper-pagination {
        display: flex;
        position: absolute;
        bottom: 100px;
        gap: 16px;
        justify-content: center;
        width: 100%;
        padding-bottom: 32px;
    }

    .swiper-pagination-bullet {
        width: 12px;
        height: 12px;
        border-radius: 25px;
        background-color: ${Colors.Grey300};
    }

    .swiper-pagination-bullet-active {
        background-color: ${Colors.Grey500};
    }
`;

export const StyledLink = styled(Link)`
    background: none;
    border: none;
`;

export const CardContainer = styled(View)`
    background-color: ${Colors.White};
    display: flex;
    width: 100%;
    height: 100%;
    flex-direction: column;
    border-top-left-radius: 25px;
    border-top-right-radius: 25px;
`;

export const CardContent = styled(View)`
    padding: 16px;
    flex-direction: column;
    display: flex;
    flex: 1;
    overflow: hidden;
`;

export const CloseButtonContainer = styled(View)`
    display: flex;
    justify-content: flex-end;
`;

export const RegistrationContainer = styled(View)`
    display: flex;
    flex-direction: column;
    padding-bottom: 16px;
`;


export const StyledTextFormat = styled(TextFormat)`
    text-align: center;
`


export const RegisterTypeContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    margin: 16px 0px;
`;


export const StyledInfoButton = styled(View)`
    margin: 0;
`;


export const TooltipContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
`;

export const StyledInfoContainer = styled(View)`
    background-color: ${Colors.Grey100};
    width: 70vw;
    padding-left: 20px;
    padding-right: 20px;
    border-radius: ${CARD_STYLES.borderRadius};
`;
