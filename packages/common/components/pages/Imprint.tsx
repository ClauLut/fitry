import * as React from "react";
import { View } from "@monorepo/common/components/essentials/view/View";
import styled from "styled-components";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Colors } from "@monorepo/common/util/Colors";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { useTranslation } from "react-i18next";
import { Breakpoints } from "../../util/Types";

const StyledDiv = styled(View)`
  display: flex;
  flex-direction: column;
  width: 80%;
  @media (max-width: ${Breakpoints.M}px) {
    width: 100%;
  }
`;

const StyledTextDiv = styled(View)`
  text-align: justify;
`;

export const StyledIcon = styled(Icon)`
  height: 3rem;
  width: 3rem;
  align-self: end;
  margin-bottom: -3rem;
`;

export const Imprint: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const infoTextFitry =
    t("imprint.infoFitry") ??
    `Fitry is an innovative fitness community app designed to solve the
  problem of lacking motivation and knowledge when exercising alone. Our
  goal is to create a platform where users can achieve their fitness
  goals and support and motivate each other. With Fitry, users can
  easily create training plans and document their progress. They can
  share their plans with others and receive feedback from experienced
  trainers to reach their goals more effectively. Users can also connect
  with other members of the community to exchange experiences, get tips,
  and achieve their fitness goals together.`;

  const infoTextTeam =
    t("imprint.team") ??
    `The Fitry team consists of MultiMediaTechnology (MMT) developers who
  ensure that the app is user-friendly and intuitive. Juliane Mohr
  (project manager), Claudia Lutnik and Elizaveta Zaburunova are
  responsible for web programming, both frontend and backend, as well as
  UI/UX design.`;

  return (
    <StyledDiv>
      <CancelButton />
      <TextFormat type={"title"}>
        {t("imprint.titleImprint") ?? "Imprint"}
      </TextFormat>
      <StyledIcon type="FhLogo" size="xs" />

      <TextFormat type={"subheading1Regular"} customColor={Colors.Lila500}>
        {t("imprint.whatIsFitry") ?? "What is Fitry?"}
      </TextFormat>
      <StyledTextDiv>
        <TextFormat type={"body2Light"}>{infoTextFitry}</TextFormat>
      </StyledTextDiv>
      <TextFormat type={"subheading1Regular"} customColor={Colors.Lila500}>
        {t("imprint.whoIsBehind") ?? "Who is behind Fitry?"}
      </TextFormat>
      <StyledTextDiv>
        <TextFormat type={"body2Light"}>{infoTextTeam}</TextFormat>
      </StyledTextDiv>
      <TextFormat type={"subheading1Regular"} customColor={Colors.Lila500}>
        {t("imprint.contactUs") ?? "Contact Us"}
      </TextFormat>
      <TextFormat type={"body2Light"}>
        {t("profile.createNewPassword.email") ?? "email"}: service@fitry.app
      </TextFormat>
      <TextFormat type={"body2Light"} marginBlock={0}>
        FH Salzburg
      </TextFormat>
      <TextFormat type={"body2Light"} marginBlock={0}>
        Urstein S 1, 5412 Salzburg
      </TextFormat>
      <TextFormat type={"body2Light"} marginBlock={0}>
        Austria
      </TextFormat>
      <TextFormat type={"body2Light"}>
        {t("imprint.responsible") ?? "Responsible Person"}: Juliane Mohr
        (service@fitry.app)
      </TextFormat>
    </StyledDiv>
  );
};
