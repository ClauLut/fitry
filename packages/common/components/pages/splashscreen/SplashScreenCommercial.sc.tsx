import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Breakpoints } from "@monorepo/common/util/Types";
import { Colors } from "@monorepo/common/util/Colors";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { CARD_STYLES } from "../../../util/Styles";

export const Root = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const RightContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const BenefitsContainer = styled(View)`
  display: flex;
  flex-direction: row;
  gap: 2rem;
  margin-top: 12rem;
  margin-left: 2rem;
  margin-right: 2rem;
  z-index: 1000;
  justify-content: center;
  @media (max-width: 900px) {
    flex-wrap: wrap;
    justify-content: center;
    margin-top: 8rem;
  }
`;

export const CardTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const StepsContainerDesktop = styled(View)`
  display: flex;
  flex-direction: column;
`;

export const StatisticTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  text-align: center;
`;

export const StatisticContainer = styled(View)`
  display: flex;
  flex-direction: row;
  background-color: ${Colors.White};
  align-self: center;
  justify-content: space-between;
  width: 50%;
  height: 6rem;
  padding: 2rem;
  min-width: 10rem;
  justify-content: center;
`;

export const CardContainerTraining = styled(View)`
  background-color: ${Colors.Lila300};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  width: 25%;
  height: 10rem;
  padding: 2rem;
  min-width: 10rem;
  text-align: center;
`;

export const CardContainerCommunity = styled(View)`
  background-color: ${Colors.Yellow300};
  border: ${CARD_STYLES.border};
  border-radius: ${CARD_STYLES.borderRadius};
  width: 25%;
  height: 10rem;
  padding: 2rem;
  min-width: 10rem;
  text-align: center;
`;

export const ColorContainer = styled(View)<{ color: string }>`
  background-color: ${(props) => props.color};
  width: 100%;
  display: flex;
  flex-direction: column;
  border-bottom-left-radius: 120px;
  border-bottom-right-radius: 120px;
  position: relative;
  margin-bottom: 100px;

  @media (min-width: ${Breakpoints.M}px) {
    height: 80vh;
  }

  @media (min-width: ${Breakpoints.L}px) {
    margin-bottom: 0px;
  }
`;

export const LoginButton = styled(PrimaryButton)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 25px;
  z-index: 1;
  width: 120px;

  @media (min-width: ${Breakpoints.M}px) {
    width: 180px;
  }
  @media (min-width: ${Breakpoints.L}px) {
    margin: 32px 48px;
  }
`;

export const LogoContainer = styled(View)`
  background-color: white;
  display: flex;
  padding: 16px;

  @media (min-width: ${Breakpoints.L}px) {
    border-radius: 50%;
    width: 300px;
    height: 160px;
    position: absolute;
    left: -50px;
    top: -20px;
    justify-content: center;
    padding: 0;
  }
`;

export const StyledLogo = styled(Image)`
  width: 150px;
`;

export const Header = styled(View)`
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media (min-width: ${Breakpoints.L}px) {
    flex-direction: row;
  }
`;

export const HeaderContainer = styled(View)`
  justify-content: center;
  align-items: center;
  margin: 100px 32px 16px 32px;
  display: flex;
  flex: 1;
  flex-direction: column;

  @media (min-width: ${Breakpoints.L}px) {
    align-items: flex-end;
    margin: 32px 0 32px 32px;
  }
`;

export const TextContainer = styled(View)`
  justify-content: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  @media (min-width: ${Breakpoints.M}px) {
    max-width: 450px;
  }

  @media (min-width: ${Breakpoints.L}px) {
    align-items: flex-start;
    text-align: left;
  }
`;

export const IllustrationContainer = styled(View)`
  display: flex;
  flex-direction: column;
  position: relative;

  @media (min-width: ${Breakpoints.L}px) {
    width: 60%;
    justify-content: flex-end;
    align-items: center;
  }
`;

export const IllustrationBackgroundShape = styled(Image)`
  position: absolute;
  right: -80px;
  max-height: 600px;

  @media (min-width: ${Breakpoints.M}px) {
    top: -50px;
  }

  @media (min-width: ${Breakpoints.L}px) {
    top: -80px;
    max-width: 100%;
    min-height: 120%;
  }
`;

export const Illustration = styled(Image)`
  z-index: 1;
  max-height: 250px;
  margin: 200px 50px 0 auto;

  @media (min-width: ${Breakpoints.L}px) {
    padding-left: 150px;
    max-height: 400px;
    margin: 0;
  }
`;

export const StepsIllustration = styled(Image)`
  z-index: 1;
  max-width: 65%;
  @media (min-width: 900px) {
    content-visibility: hidden;
  }
`;

export const StepsIllustrationBig = styled(Image)`
  z-index: 1;
  max-width: 45%;

  @media (max-width: 900px) {
    content-visibility: hidden;
  }
`;

export const StepsContainer = styled(View)`
  display: flex;
  flex-direction: row;
  margin-top: 8rem;
  margin-left: 12rem;
  gap: 8rem;
  @media (max-width: 900px) {
    flex-direction: column;
    margin-top: 2rem;
    margin-left: 0rem;
    gap: 4rem;
  }
`;

export const StepsTextContainer = styled(View)`
  display: flex;
  flex-direction: column;
  width: 65%;
  align-items: center;
  text-align: -webkit-center;
`;

export const StepsContainerSmall = styled(View)`
  @media (max-width: 900px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4rem;
    align-items: center;
    margin-bottom: 2rem;
    margin-top: 2rem;
  }
`;

export const StepsContainerBig = styled(View)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  justify-content: flex-start;
  gap: 25%;

  @media (max-width: 1500px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 10%;
    justify-content: flex-start;
  }

  @media (max-width: 1100px) {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2%;
    justify-content: flex-start;
  }
`;

export const SplashSliderContainer = styled(View)`
  @media (min-width: ${Breakpoints.M}px) {
    margin-top: 100px;
  }
`;

export const HeaderInner = styled(View)`
  padding: 32px;
  max-width: 500px;
`;

export const StyledTextFormat = styled(TextFormat)`
  margin: 0;
`;

export const StyledNumberTextFormat = styled(TextFormat)`
  margin: 0;
  width: 10rem;
`;

export const StyledNumberFormat = styled(TextFormat)`
  margin: 0;
  font-weight: bold;
  font-size: 4rem;
`;

export const StyledTextFormatBold = styled(TextFormat)`
  font-weight: bold;
  margin: 1rem;
  font-size: 1.5rem;
`;

export const RegisterButton = styled(PrimaryButton)`
  margin-top: 32px;
`;

export const Footer = styled(View)`
  display: flex;
  justify-content: center;
  margin: 16px;
  background-color: ${Colors.Grey100};
  border-radius: 15px;
`;

export const StyledLink = styled(Link)`
  p {
    color: ${Colors.Lila500};
  }
`;
