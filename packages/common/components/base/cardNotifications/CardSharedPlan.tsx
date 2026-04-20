import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import {
  NotificationType,
  SharedPlanType,
  TrainingType,
} from "@monorepo/common/database/DataTypes";
import { sortByIndex } from "@monorepo/common/util/Helpers";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { useClient } from "react-supabase";
import { SvgGenerator } from "../cardTraining/SvgGenerator";
import { IconButton } from "../iconButton/IconButton";
import { TextFormat } from "../textFormat/TextFormat";
import { useTrainingDatabase } from "@monorepo/common/util/hooks/useTrainingDatabase";
import * as sc from "./CardNotifications.sc";
import { IconType } from "@monorepo/common/util/Icons";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useTranslation } from "react-i18next";

export type CardSharedPlanProps = {
  sharedPlanInfo: SharedPlanType;
  notification: NotificationType;
  senderName: string;
  date: string;
};

type WorkoutData = {
  workout_index: number | null;
  workout_color: string;
};

export const CardSharedPlan: React.FunctionComponent<CardSharedPlanProps> = ({
  notification,
  ...props
}: CardSharedPlanProps) => {
  const client = useClient();
  const { t } = useTranslation();
  const { user } = React.useContext(RouterContext);
  const { deepCopyTraining } = useTrainingDatabase();
  const [trainingInfo, setTrainingInfo] = React.useState<TrainingType>();
  const [status, setStatus] = React.useState<number>();

  const [workoutData, setWorkoutData] = React.useState<Array<WorkoutData>>();
  const [sequentialDayColors, setSequentialDayColors] = React.useState<
    Array<string>
  >([]);

  async function getWorkoutData() {
    const { data: workouts, error } = await client
      .from("workout")
      .select("workout_index, workout_color")
      .eq("training_id", trainingInfo?.training_id);
    return { data: workouts, error };
  }

  React.useEffect(() => {
    if (trainingInfo?.training_id) {
      getWorkoutData().then((res) => {
        if (res.data) {
          const colors = res.data
            .sort(sortByIndex)
            .map((workout) => workout.workout_color);
          setSequentialDayColors(colors);
          setWorkoutData(res.data);
        }
      });
    }
  }, [trainingInfo]);

  const handleSave = () => {
    setStatus(2);
    if (props.sharedPlanInfo.training_id && user?.user_uid) {
      deepCopyTraining(props.sharedPlanInfo.training_id, user?.user_uid).then(
        (res) => {
          console.warn(res, "workout_exercise insert");
          client
            .from("shared_plan")
            .update({ status_id: 2 })
            .eq("notification_id", props.sharedPlanInfo.notification_id)
            .then(() => {
              console.warn(res, "shared_plan");
            });
        }
      );
    }
  };

  const handleDelete = () => {
    client
      .from("shared_plan")
      .update({ status_id: 3 })
      .eq("notification_id", notification.notification_id)
      .select("*")
      .then((res) => {
        console.warn(res, "response");
        if (res.data) {
          setStatus(3);
        }
      });
  };

  const handleBack = () => {
    client
      .from("shared_plan")
      .update({ status_id: 1 })
      .eq("notification_id", notification.notification_id)
      .select("*")
      .then((res) => {
        if (res.data) {
          setStatus(1);
        }
      });
  };

  React.useEffect(() => {
    client
      .from("training")
      .select("*")
      .eq("training_id", props.sharedPlanInfo.training_id)
      .then((res) => {
        if (res.data) {
          setTrainingInfo(res.data[0]);
        }
      });
  }, []);

  React.useEffect(() => {
    setStatus(props.sharedPlanInfo.status_id ?? 1);
  }, [props.sharedPlanInfo]);

  /*@ts-ignore*/
  function formatDate(dateString) {
    const dateObj = new Date(dateString);
    const day = dateObj.getDate().toString().padStart(2, "0");
    const month = (dateObj.getMonth() + 1).toString().padStart(2, "0");
    const year = dateObj.getFullYear().toString();
    const formattedDate = `${day}.${month}.${year}`;
    return formattedDate;
  }

  return (
    <sc.StyledCardContainer>
      <sc.StyledImgContainer>
        <sc.StyledContainer>
          <sc.StyledImageContainer>
            {trainingInfo?.training_type_id === 1 && (
              <Icon
                type={
                  workoutData && workoutData.length < 7
                    ? (("day" + workoutData?.length) as IconType)
                    : "day1"
                }
              />
            )}
            {trainingInfo?.training_type_id === 2 && (
              <SvgGenerator
                sequentialDayColors={
                  sequentialDayColors.length > 0
                    ? sequentialDayColors
                    : [Colors.Lila100]
                }
              />
            )}
          </sc.StyledImageContainer>
        </sc.StyledContainer>
      </sc.StyledImgContainer>
      <sc.StyledTextContainer>
        <TextFormat type={"inputLabel"}>
          {props.senderName}{" "}
          {t("profile.notifications.sharedPlanWithYou") ??
            "shared a plan with you: "}{" "}
          {trainingInfo?.training_name}{" "}
          {props.sharedPlanInfo.message && `-"${props.sharedPlanInfo.message}"`}
        </TextFormat>
        <sc.StyledTextFormat>
          {formatDate(notification.created_at)}
        </sc.StyledTextFormat>
      </sc.StyledTextContainer>
      <sc.StyledIconButtonContainer>
        {status && status == 1 && (
          <>
            <IconButton
              type={"primary"}
              icon={"bookMarkWhite"}
              bgColor={"Green500"}
              size={"sm"}
              onClick={handleSave}
            />
            <IconButton
              type={"primary"}
              icon={"trashWhite"}
              bgColor={"WarningRed"}
              size={"sm"}
              onClick={handleDelete}
            />
          </>
        )}
        {status && status == 3 && (
          <>
            <IconButton
              type={"primary"}
              icon={"rotateLeftWhite"}
              bgColor={"Green500"}
              size={"sm"}
              onClick={handleBack}
            />
          </>
        )}
      </sc.StyledIconButtonContainer>
    </sc.StyledCardContainer>
  );
};
