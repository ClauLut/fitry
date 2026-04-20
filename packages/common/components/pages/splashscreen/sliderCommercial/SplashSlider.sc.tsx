import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";

export const SwiperRoot = styled(View)`
  position: relative;
  overflow: hidden;
  margin: auto;
  width: 100%;

  .swiper {
    display: flex;
  }

  .swiper-wrapper {
    display: flex;
    margin: 60px 0;
  }

  .swiper-pagination {
    display: flex;
    position: absolute;
    bottom: 60px;
    gap: 16px;
    justify-content: center;
    width: 100%;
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

export const SlideRoot = styled(View)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const TextContainer = styled(View)`
  align-items: center;
  text-align: center;
  justify-content: center;
  display: flex;
  flex-direction: column;
  max-width: 500px;
  padding: 16px 16px 60px 16px;
`;
