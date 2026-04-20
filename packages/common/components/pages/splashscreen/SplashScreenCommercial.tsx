import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { SplashSlider } from "./sliderCommercial/SplashSlider";
import { useClient } from "react-supabase";
import * as sc from "./SplashScreenCommercial.sc";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { useTranslation } from "react-i18next";
import { ACTION_TO_SIGNUP_INSERT } from "@monorepo/common/database/DataTypes";
import { PrimaryButton } from "../../base/primaryButton/PrimaryButton";

interface SplashScreenProps {
  commercialType: "training" | "community";
}

export const SplashScreenCommercial: React.FunctionComponent<
  SplashScreenProps
> = ({ commercialType }) => {
  const client = useClient();
  // set content by commercial type
  const { t } = useTranslation();
  const navigator = useNavigator();
  const slideIndex = commercialType == "training" ? 0 : 1;
  const titleTraining =
    t("splashScreen.titleSplashScreenTraining") ?? "Gym-Focused Training Plans";
  const subTitleTraining =
    t("splashScreen.subTitleSplashScreenTraining") ??
    "Build Your Perfect Plan for Your Gym's Equipment and Your Goals";
  const titleCommunity =
    t("splashScreen.titleSplashScreenCommunity") ??
    "Get Inspired by the Fitness Community";
  const subTitleCommunity =
    t("splashScreen.subTitleSplashScreenCommunity") ??
    "Connect with Others on a Similar Journey and Share Tips and Advice";
  const title = commercialType == "training" ? titleTraining : titleCommunity;
  const text =
    commercialType == "training" ? subTitleTraining : subTitleCommunity;

  const trackingGoogleAd = async () => {
    const newAction: ACTION_TO_SIGNUP_INSERT = {
      screen: commercialType,
    };
    return await client
      .from("ACTION_TO_SIGN_UP")
      .insert([newAction])
      .select("*");
  };

  const navigateToSignUp = () => {
    trackingGoogleAd().then(() => {
      navigator.navigate("SignUp");
    });
  };

  const { user } = React.useContext(RouterContext);
  if (user) {
    return <RedirectRoute to={"Training"} />;
  } else {
    return (
      <sc.Root>
        <sc.ColorContainer color={Colors.Lila500}>
          <sc.LogoContainer>
            <sc.StyledLogo src={ImageDefinitions.logoTextRight} alt={"logo"} />
          </sc.LogoContainer>
          <sc.LoginButton
            theme="lila"
            type="primary"
            size="md"
            text="Login"
            onClick={() => navigator.navigate("SignIn")}
          />

          <sc.Header>
            <sc.HeaderContainer>
              <sc.TextContainer>
                <sc.StyledTextFormat type="display1" customColor={Colors.White}>
                  {title}
                </sc.StyledTextFormat>
                <TextFormat type="body2Light" customColor={Colors.White}>
                  {text}
                </TextFormat>
                <sc.RegisterButton
                  theme="lila"
                  type="secondary"
                  size="md"
                  text={
                    t("splashScreen.getStartedForFree") ??
                    "Get started for free"
                  }
                  onClick={navigateToSignUp}
                />
              </sc.TextContainer>
            </sc.HeaderContainer>
            <sc.IllustrationContainer>
              <sc.IllustrationBackgroundShape
                src={ImageDefinitions.whiteShape}
                alt={"shape"}
              />
              <sc.Illustration
                src={ImageDefinitions.illustration}
                alt={"shape"}
              />
            </sc.IllustrationContainer>
          </sc.Header>
        </sc.ColorContainer>
        {/*         <sc.SplashSliderContainer>
          <SplashSlider initialSlideIndex={slideIndex} />
        </sc.SplashSliderContainer> */}{" "}
        <sc.BenefitsContainer>
          <sc.CardContainerTraining>
            <sc.CardTextContainer>
              <sc.StyledTextFormatBold type="body2Regular">
                {t("main.navigation.Training")}
              </sc.StyledTextFormatBold>
              <sc.StyledTextFormat type="inputText">
                {t("splashScreen.createOwnTraining")}
              </sc.StyledTextFormat>
            </sc.CardTextContainer>
          </sc.CardContainerTraining>
          <sc.CardContainerCommunity>
            <sc.StyledTextFormatBold type="body2Regular">
              {t("main.navigation.Community")}
            </sc.StyledTextFormatBold>
            <sc.StyledTextFormat type="inputText">
              {t("splashScreen.empowerFitness")}
            </sc.StyledTextFormat>
          </sc.CardContainerCommunity>
          <sc.RightContainer>
            <sc.StatisticContainer>
              <sc.StatisticTextContainer>
                <sc.StyledNumberFormat type="headline">
                  193
                </sc.StyledNumberFormat>
                <sc.StyledNumberTextFormat type="inputText">
                  {t("splashScreen.registred")}
                </sc.StyledNumberTextFormat>
              </sc.StatisticTextContainer>
              <sc.StatisticTextContainer>
                <sc.StyledNumberFormat type="headline">
                  12
                </sc.StyledNumberFormat>
                <sc.StyledNumberTextFormat type="inputText">
                  {t("splashScreen.gymsAreIn")}
                </sc.StyledNumberTextFormat>
              </sc.StatisticTextContainer>
            </sc.StatisticContainer>{" "}
            <PrimaryButton
              text={t("splashScreen.registerNow") ?? "Register Now!"}
              type={"primary"}
              size={"md"}
              theme={"lila"}
              onClick={navigateToSignUp}
            />
          </sc.RightContainer>
        </sc.BenefitsContainer>
        <sc.StepsContainer>
          <sc.StepsIllustrationBig
            src={ImageDefinitions.stepsIllustrationBig}
            alt={"shape"}
          />
          <sc.StepsContainerBig>
            <sc.StepsContainerSmall>
              <sc.StepsIllustration
                src={ImageDefinitions.stepsSecondStep}
                alt={"shape"}
              />
              <sc.StepsTextContainer>
                <sc.StyledTextFormatBold type="subheading1Regular">
                  {t("splashScreen.createShare")}
                </sc.StyledTextFormatBold>
                <sc.StyledTextFormat type="body2Regular">
                  {t("splashScreen.subtext1")}
                </sc.StyledTextFormat>
              </sc.StepsTextContainer>
            </sc.StepsContainerSmall>

            <sc.StepsContainerSmall>
              <sc.StepsIllustration
                src={ImageDefinitions.stepsSecondStep}
                alt={"shape"}
              />
              <sc.StepsTextContainer>
                <sc.StyledTextFormatBold type="body2Regular">
                  {t("splashScreen.joinGroup")}
                </sc.StyledTextFormatBold>
                <sc.StyledTextFormat type="body2Regular">
                  {t("splashScreen.subtext2")}
                </sc.StyledTextFormat>
              </sc.StepsTextContainer>
            </sc.StepsContainerSmall>

            <sc.StepsContainerSmall>
              <sc.StepsIllustration
                src={ImageDefinitions.stepsSecondStep}
                alt={"shape"}
              />
              <sc.StepsTextContainer>
                <sc.StyledTextFormatBold type="body2Regular">
                  {t("splashScreen.stayTrack")}
                </sc.StyledTextFormatBold>
                <sc.StyledTextFormat type="body2Regular">
                  {t("splashScreen.subtext3")}
                </sc.StyledTextFormat>
              </sc.StepsTextContainer>
            </sc.StepsContainerSmall>
          </sc.StepsContainerBig>
        </sc.StepsContainer>
        <sc.Footer>
          <sc.StyledLink to={"Imprint"} text={"Imprint"} withATag />
        </sc.Footer>
      </sc.Root>
    );
  }
};
