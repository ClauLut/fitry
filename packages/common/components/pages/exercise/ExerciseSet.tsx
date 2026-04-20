import * as React from "react";
import { useTranslation } from "react-i18next";
import { SetsOfExerciseViewType } from "../../../database/DataTypes";
import { Badge } from "../../base/badge/Badge";
import { TextFormat } from "../../base/textFormat/TextFormat";
import * as sc from "./Exercise.sc";

type ExerciseSetProps = {
  set: SetsOfExerciseViewType;
  index: number;
  keyName: string;
};

export const ExerciseSet: React.FunctionComponent<ExerciseSetProps> = ({
  set,
  index,
  keyName,
}: ExerciseSetProps) => {
  const { t } = useTranslation();
  return (
    <sc.InnerContainer>
      <Badge
        type={set.is_alternative ? "yellow" : "lila"}
        isSmall={true}
        text={(index + 1).toString()}
      />
      <sc.StyledContainer>
        <sc.InnerText>
          <TextFormat
            key={index + "-weight-" + keyName}
            type={"smallBold"}
            marginBlock={0}
          >
            {t("training.exercise.weight") ?? "Weight"}
          </TextFormat>
          <TextFormat
            key={index + "-amount" + keyName}
            type={"smallRegular"}
            marginBlock={0}
          >
            {set.amount} {set.weight}
          </TextFormat>
        </sc.InnerText>
        <sc.InnerText>
          <TextFormat type={"smallBold"} marginBlock={0}>
            {t("training.exercise.reps") ?? "Reps"}
          </TextFormat>
          <sc.InnerRow>
            <TextFormat
              key={index + "-min" + keyName}
              type={"smallRegular"}
              marginBlock={0}
            >
              Min: {set.min}
            </TextFormat>
            <TextFormat
              key={index + "-max" + keyName}
              type={"smallRegular"}
              marginBlock={0}
            >
              Max: {set.max}
            </TextFormat>
          </sc.InnerRow>
        </sc.InnerText>
      </sc.StyledContainer>
    </sc.InnerContainer>
  );
};
