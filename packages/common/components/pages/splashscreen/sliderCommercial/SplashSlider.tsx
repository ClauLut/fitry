import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import * as React from "react";
import { Pagination, Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { ImageDefinitions, ImageUrl } from "@monorepo/common/util/Icons";
import { useTranslation } from "react-i18next";
import { Image } from "@monorepo/common/components/essentials/image/Image";

import * as sc from "./SplashSlider.sc";

export type SlideContent = {
  image: ImageUrl;
  title: string;
  text: string;
};

export const SplashSlider: React.FunctionComponent<{
  initialSlideIndex: number;
}> = ({ initialSlideIndex }) => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();

  const slidesContent: SlideContent[] = [
    {
      image: "featureBadgeTraining",
      title: t("main.navigation.Training") ?? "Training",
      text:
        t("splashScreen.textTraining") ??
        "Create your own workout plans. Track your training and see your progress.",
    },
    {
      image: "featureBadgeCommunity",
      title: t("main.navigation.Community") ?? "Community",
      text:
        t("splashScreen.textCommunity") ??
        "Be Part of the FitFriends community to empower your fitness journey with our supportive community.",
    },
    {
      image: "featureBadgeChat",
      title: t("main.navigation.Chat") ?? "Chat",
      text:
        t("splashScreen.textChat") ??
        "Chat with your FitFriends and share some experiences.",
    },
    {
      image: "featureBadgeProfile",
      title: t("main.navigation.Profile") ?? "Profile",
      text:
        t("splashScreen.textProfile") ??
        "Create your own Profile as FitFriend or GymGroup.",
    },
  ];

  if (user) {
    return <RedirectRoute to={"Training"} />;
  } else {
    return (
      <sc.SwiperRoot>
        <Swiper
          slidesPerView={1}
          initialSlide={initialSlideIndex}
          centeredSlides={true}
          spaceBetween={16}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination, Autoplay]}
        >
          {slidesContent.map((slide, index) => {
            return (
              <SwiperSlide key={index}>
                <sc.SlideRoot>
                  <Image
                    src={ImageDefinitions[slide.image]}
                    alt={"feature-" + index}
                  />
                  <sc.TextContainer>
                    <TextFormat type="subheading2Regular">
                      {slide.title}
                    </TextFormat>
                    <TextFormat type="body2Light">{slide.text}</TextFormat>
                  </sc.TextContainer>
                </sc.SlideRoot>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </sc.SwiperRoot>
    );
  }
};
