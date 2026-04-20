import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import {
  ExercisesOfWorkoutViewType,
  SetsOfExerciseViewType,
} from "@monorepo/common/database/DataTypes";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { EditedExercise } from "../../pages/workout/Workout";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./CardExercise.sc";

export type CardExerciseProps = {
  editMode?: boolean;
  exercise: EditedExercise;
  exerciseName: string;
  workoutName: string;
  sets?: Array<SetsOfExerciseViewType>;
  plan_name: string;
  plan_id: number;
  refreshFunction: () => void;
  workoutTrackingId?: number;
  handleDuplicate: (duplicateExercise: ExercisesOfWorkoutViewType) => void;
  handleDelete: (deleteExercise: ExercisesOfWorkoutViewType) => void;
  handleDown: (exercise: EditedExercise) => void;
  handleUp: (exercise_id: EditedExercise) => void;
  exercisesLength?: number;
};

type EntryPreview = {
  minRep: number;
  maxRep: number;
  amount: string;
};

export const CardExercise: React.FunctionComponent<CardExerciseProps> = ({
  exerciseName,
  editMode,
  sets,
  exercise,
  workoutName,
  plan_name,
  plan_id,
  refreshFunction,
  workoutTrackingId,
  ...props
}: CardExerciseProps) => {
  const [logPreview, setLogPreview] = React.useState<EntryPreview>();
  const { t } = useTranslation();

  React.useEffect(() => {
    if (sets) {
      /*TODO: fetch set 1st order data of this exercise or use first set entry*/
      const setsOrder0 = sets.find(
        (set) => set.order_number == 0 && !set.is_alternative
      );
      if (setsOrder0) {
        setLogPreview({
          minRep: setsOrder0.min ?? 0,
          maxRep: setsOrder0.max ?? 0,
          amount: setsOrder0.amount != null ? setsOrder0.amount.toString() : "",
        });
      }
    }
  }, [sets]);

  return (
    <sc.ContainerLink
      to={editMode ? "" : "Exercise"}
      params={{
        sets: sets,
        exercise: exercise,
        workout_exercise_id: exercise.workout_exercise_id,
        workout_name: workoutName,
        workout_id: exercise.workout_id,
        plan_name,
        plan_id,
        workoutTrackingId,
      }}
      withATag
    >
      <sc.StyledContainer>
        <sc.StyledLeftContainer>
          <sc.StyledImageContainer>
            {/*TODO: add image generator for exercise if existing, else only coloring it */}
          </sc.StyledImageContainer>
          <sc.StyledTextContainer>
            <sc.StyledTextFormat type={"subheading1Regular"} marginBlock={0}>
              {exerciseName}
            </sc.StyledTextFormat>
            {logPreview && (
              <sc.StyledInfoContainer>
                <TextFormat type={"body1Light"} marginBlock={5}>
                  {logPreview.minRep} - {logPreview.maxRep}{" "}
                  {t("training.exercise.reps") ?? "Reps"}
                </TextFormat>
                <TextFormat
                  type={"body2Regular"}
                  marginBlock={0}
                  customColor={Colors.Lila300}
                >
                  {logPreview.amount}
                </TextFormat>
                <TextFormat type={"body1Light"} marginBlock={5}>
                  {" "}
                  kg
                </TextFormat>
              </sc.StyledInfoContainer>
            )}
          </sc.StyledTextContainer>
        </sc.StyledLeftContainer>
        {editMode && (
          <sc.StyledEditButtonContainer>
            {props.exercisesLength &&
              exercise.order_number != props.exercisesLength - 1 && (
                <IconButton
                  icon={"arrowDown"}
                  type={"primary"}
                  size={"sm"}
                  bgColor={"Lila100"}
                  onClick={() => props.handleDown(exercise)}
                />
              )}

            {exercise.order_number != 0 && (
              <IconButton
                icon={"arrowUp"}
                type={"primary"}
                size={"sm"}
                bgColor={"Lila100"}
                onClick={() => props.handleUp(exercise)}
              />
            )}
            <IconButton
              icon={"copyWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila300"}
              onClick={() => props.handleDuplicate(exercise)}
            />
            <IconButton
              icon={"trashWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"WarningRed"}
              onClick={() => props.handleDelete(exercise)}
            />
          </sc.StyledEditButtonContainer>
        )}
        {!editMode && (
          <sc.StyledLink
            to={"Exercise"}
            params={{
              sets: sets,
              exercise: exercise,
              workout_exercise_id: exercise.workout_exercise_id,
              workout_name: workoutName,
              workout_id: exercise.workout_id,
              plan_name,
              plan_id,
              workoutTrackingId,
            }}
          >
            <Icon type={"chevronRightGrey200"} />
          </sc.StyledLink>
        )}
      </sc.StyledContainer>
    </sc.ContainerLink>
  );
};
