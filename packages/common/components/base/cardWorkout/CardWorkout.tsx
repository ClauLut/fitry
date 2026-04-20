import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { WorkoutType } from "@monorepo/common/database/DataTypes";
import { Colors, darkColors } from "@monorepo/common/util/Colors";
import { dayOfWeekAsString, getDateLabel } from "@monorepo/common/util/Helpers";
import { TrainingType } from "@monorepo/common/util/Types";
import * as React from "react";
import { useClient } from "react-supabase";
import { EditedWorkoutType } from "../../pages/training/Training";
import * as sc from "./CardWorkout.sc";

export type CardTrainingProps = {
  trainingType: TrainingType;
  trainingName: string;
  trainingId: string;
  editMode?: boolean;
  workout: EditedWorkoutType;
  refreshFunction: () => void;
  handleDuplicate: (duplicateWorkout: WorkoutType) => void;
  handleDeleteWorkout: (deleteWorkout: WorkoutType) => void;
  handleUp: (workout: EditedWorkoutType) => void;
  handleDown: (workout: EditedWorkoutType) => void;
  disableAddingNewExercise: boolean;
  workoutsLength?: number;
};

export const CardWorkout: React.FunctionComponent<CardTrainingProps> = ({
  trainingType,
  editMode,
  workout,
  trainingId,
  trainingName,
  refreshFunction,
  handleDuplicate,
  disableAddingNewExercise,
  ...props
}: CardTrainingProps) => {
  const client = useClient();
  const [dayName, setDayName] = React.useState<string | number>();
  const [lastWorkoutDay, setLastWorkoutDay] = React.useState<string>();
  const isDarkColor =
    workout.workout_color &&
    darkColors.find(
      (colorString: string) => colorString == workout.workout_color
    )
      ? true
      : false;

  function setWorkoutTrackingId(workoutId: number) {
    if (workoutId) {
      client
        .from("workout_tracking")
        .select("*")
        .eq("workout_id", workout.workout_id)
        .not("end_time", "is", "null")
        .order("end_time", { ascending: false })
        .limit(1)
        .then((res) => {
          if (res.data && res.data.length > 0) {
            const label = getDateLabel(new Date(res.data[0].end_time));
            if (label && label != "") {
              setLastWorkoutDay(label);
            }
          }
        });
    }
  }

  React.useEffect(() => {
    setWorkoutTrackingId(workout.workout_id);
  }, [client, workout.workout_id]);

  React.useEffect(() => {
    setDayName(
      trainingType === "weekdays"
        ? dayOfWeekAsString(workout.workout_index)
        : workout.workout_index + 1
    );
  }, [workout.workout_index, trainingType, editMode]);

  const CardChildren = (
    <sc.StyledContainer>
      <sc.StyledLeftContainer>
        {trainingType === "weekdays" && (
          <sc.StyledImageContainer color={workout.workout_color}>
            <TextFormat
              type="body1Regular"
              customColor={isDarkColor ? Colors.White : Colors.Grey500}
            >
              {dayName}
            </TextFormat>
          </sc.StyledImageContainer>
        )}
        {trainingType === "sequential" && (
          <sc.StyledImageContainerRounded color={workout.workout_color}>
            <TextFormat
              type="body1Regular"
              customColor={isDarkColor ? Colors.White : Colors.Grey500}
            >
              {dayName}
            </TextFormat>
          </sc.StyledImageContainerRounded>
        )}
        <sc.StyledTextContainer>
          <sc.StyledTextFormat type={"subheading1Regular"} marginBlock={0}>
            {workout.workout_name}
          </sc.StyledTextFormat>
          {!editMode &&
            !workout.is_restday &&
            lastWorkoutDay &&
            lastWorkoutDay != "" && (
              <TextFormat
                type={"smallRegular"}
                marginBlock={5}
                customColor={Colors.Lila500}
              >
                {lastWorkoutDay}
              </TextFormat>
            )}
        </sc.StyledTextContainer>
      </sc.StyledLeftContainer>
      {editMode ? (
        <sc.StyledEditButtonContainer>
          {props.workoutsLength &&
            workout.workout_index != props.workoutsLength - 1 && (
              <IconButton
                icon={"arrowDown"}
                type={"primary"}
                size={"sm"}
                bgColor={"Lila100"}
                onClick={() => props.handleDown(workout)}
              />
            )}

          {workout.workout_index != 0 && (
            <IconButton
              icon={"arrowUp"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila100"}
              onClick={() => props.handleUp(workout)}
            />
          )}
          {!disableAddingNewExercise && (
            <IconButton
              icon={"copyWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila300"}
              onClick={() => handleDuplicate(workout)}
            />
          )}

          <IconButton
            icon={"trashWhite"}
            type={"primary"}
            size={"sm"}
            bgColor={"WarningRed"}
            onClick={() => props.handleDeleteWorkout(workout)}
          />
        </sc.StyledEditButtonContainer>
      ) : (
        !workout.is_restday && (
          <sc.StyledLink
            to={"Workout"}
            params={{
              workout: workout,
              workout_id: workout.workout_id,
              plan_id: trainingId,
              plan_name: trainingName,
            }}
          >
            <Icon type={"chevronRightGrey200"} />
          </sc.StyledLink>
        )
      )}
    </sc.StyledContainer>
  );

  if (workout.is_restday) {
    return <>{CardChildren}</>;
  } else {
    return (
      <sc.ContainerLink
        to={editMode ? "" : "Workout"}
        params={{
          workout: workout,
          workout_id: workout.workout_id,
          plan_id: trainingId,
          plan_name: trainingName,
        }}
        withATag
      >
        {CardChildren}
      </sc.ContainerLink>
    );
  }
};
