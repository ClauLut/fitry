import { Drawer } from "@monorepo/common/components/base/drawer/Drawer.web";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { ScrollView } from "@monorepo/common/components/base/scrollview/ScrollView";
import { SignIn } from "@monorepo/common/components/pages/signInOrUp/SignIn";
import { SplashSlide } from "@monorepo/common/components/pages/splashscreen/splashslide/SplashSlide";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { Pagination } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./SplashScreen.sc";
import { ContainerPosition } from "@monorepo/common/components/base/drawer/DrawerType";
import { useTranslation } from "react-i18next";

export const SplashScreen: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const [infoFitFriend, toggleInfoFitFriend] = React.useState<boolean>(false);
  const [infoGymGroup, toggleInfoGymGroup] = React.useState<boolean>(false);
  const { t } = useTranslation();

  const infoTextFitFriend =
    t("splashScreen.infoTextFitFriend") ??
    "As a FitFriend you can track your trainings, join GymGroup-Communities and chat with other FitFriends!";
  const infoTextGymGroup =
    t("splashScreen.infoTextGymGroup") ??
    "As a Gym-Owner you can create your own GymGroup, where your members can join and connect with each other...";

    return (
      <sc.Root>
        <Drawer
          isOpen={isOpen}
          onOutsideclick={() => setIsOpen(false)}
          position={ContainerPosition.Bottom}
          containerHeight={0.7}
          containerWidth={0.6}
        >
          <sc.CardContainer>
            <sc.CardContent>
              <sc.CloseButtonContainer>
                <IconButton
                  type={"secondary"}
                  size={"base"}
                  icon="close"
                  onClick={() => setIsOpen(false)}
                />
              </sc.CloseButtonContainer>
              <ScrollView>
                <sc.RegistrationContainer>
                  <SignIn withoutCancelButton />
                  <sc.StyledTextFormat>
                    {t("splashScreen.orSignUp") ?? "Or Sign Up"}
                  </sc.StyledTextFormat>
                  <sc.RegisterTypeContainer>
                    <sc.StyledLink withATag to={"SignUp"}>
                      <PrimaryButton
                        type="secondary"
                        text={
                          t("profile.signUp.signUpAsFitFriend") ??
                          "Sign Up as FitFriend"
                        }
                        size={"md"}
                        theme={"lila"}
                        onClick={() => setIsOpen(true)}
                      />
                    </sc.StyledLink>
                    <sc.TooltipContainer>
                      <sc.StyledInfoButton
                        onClick={() => toggleInfoFitFriend(!infoFitFriend)}
                      >
                        <TextFormat
                          type={"linkText"}
                          customColor={Colors.Lila500}
                        >
                          {t("splashScreen.whatIsAFitFriend") ??
                            "What is a FitFriend?"}
                        </TextFormat>
                      </sc.StyledInfoButton>
                      {infoFitFriend && (
                        <sc.StyledInfoContainer>
                          <TextFormat>{infoTextFitFriend}</TextFormat>
                        </sc.StyledInfoContainer>
                      )}
                    </sc.TooltipContainer>
                  </sc.RegisterTypeContainer>
                  <sc.RegisterTypeContainer>
                    <sc.StyledLink to={"SignUpGymGroup"}>
                      <PrimaryButton
                        type="secondary"
                        text={
                          t("profile.signUp.signupAsGymGroup") ??
                          "Sign Up as GymGroup"
                        }
                        size={"md"}
                        theme={"lila"}
                        onClick={() => setIsOpen(true)}
                      />
                    </sc.StyledLink>
                    <sc.TooltipContainer>
                      <sc.StyledInfoButton
                        onClick={() => toggleInfoGymGroup(!infoGymGroup)}
                      >
                        <TextFormat
                          type={"linkText"}
                          customColor={Colors.Lila500}
                        >
                          {t("splashScreen.whatIsAGymGroup") ??
                            "What is a GymGroup?"}
                        </TextFormat>
                      </sc.StyledInfoButton>
                      {infoGymGroup && (
                        <sc.StyledInfoContainer>
                          <TextFormat>{infoTextGymGroup}</TextFormat>
                        </sc.StyledInfoContainer>
                      )}
                    </sc.TooltipContainer>
                  </sc.RegisterTypeContainer>
                </sc.RegistrationContainer>
              </ScrollView>
            </sc.CardContent>
          </sc.CardContainer>
        </Drawer>

        <sc.SwiperRoot>
          <Swiper
            slidesPerView={1}
            initialSlide={0}
            centeredSlides={true}
            spaceBetween={16}
            pagination={{
              clickable: true,
            }}
            modules={[Pagination]}
          >
            <SwiperSlide>
              <SplashSlide
                color={Colors.Lila500}
                title={t("main.navigation.Training") ?? "Training"}
                text={
                  t("splashScreen.textTraining") ??
                  "Create your own workout plans. Track your training and see your progress."
                }
                theme="lila"
                onClick={() => setIsOpen(true)}
              />
            </SwiperSlide>
            <SwiperSlide>
              <SplashSlide
                color={Colors.Yellow500}
                title={t("main.navigation.Community") ?? "Community"}
                text={
                  t("splashScreen.textCommunity") ??
                  "Be Part of the FitFriends community to empower your fitness journey with our supportive community."
                }
                theme="yellow"
                onClick={() => setIsOpen(true)}
              />
            </SwiperSlide>
            <SwiperSlide>
              <SplashSlide
                color={Colors.Blue500}
                title={t("main.navigation.Chat") ?? "Chat"}
                text={
                  t("splashScreen.textChat") ??
                  "Chat with your FitFriends and share some experiences."
                }
                theme="blue"
                onClick={() => setIsOpen(true)}
              />
            </SwiperSlide>
            <SwiperSlide>
              <SplashSlide
                color={Colors.Green500}
                title={t("main.navigation.Profile") ?? "Profile"}
                text={
                  t("splashScreen.textProfile") ??
                  "Create your own Profile as FitFriend or GymGroup."
                }
                theme="green"
                onClick={() => setIsOpen(true)}
              />
            </SwiperSlide>
          </Swiper>
        </sc.SwiperRoot>
      </sc.Root>
    );
  }
;
