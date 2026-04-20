import * as React from "react";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";

import * as sc from "./SplashSlide.sc";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { Themes } from "@monorepo/common/util/Colors";
import { PrimaryButton } from "../../../base/primaryButton/PrimaryButton";
import { useTranslation } from "react-i18next";

export type SplashSlideProps = {
  color: string;
  title: string;
  text: string;
  theme: Themes;
  onClick: () => void;
};

export const SplashSlide: React.FunctionComponent<SplashSlideProps> = ({
  color,
  title,
  text,
  theme,
  onClick,
}) => {
  const { t } = useTranslation();
  return (
    <sc.SlideRoot>
      <sc.ColorContainer color={color}>
        <sc.SytledImage src={ImageDefinitions["logoWhiteCircle"]} alt="logo" />
      </sc.ColorContainer>
      <sc.SlideContent>
        <sc.TextContainer>
          <TextFormat type="subheading2Regular">{title}</TextFormat>
          <TextFormat type="body2Regular">{text}</TextFormat>
        </sc.TextContainer>
      </sc.SlideContent>
      <PrimaryButton
        type="primary"
        text={t("splashScreen.getStartedForFree") ?? "Get started for free"}
        size={"md"}
        theme={theme}
        onClick={onClick}
      />
    </sc.SlideRoot>
  );
};
