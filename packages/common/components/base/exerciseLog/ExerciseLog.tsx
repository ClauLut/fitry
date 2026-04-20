import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import * as React from "react";
import {
  LogType,
  LogTypeInsert,
  LogWorkoutTrackingViewType,
  SetsOfExerciseViewType,
} from "../../../database/DataTypes";
import { Badge } from "../badge/Badge";
import { NumberField } from "../form/numberField/NumberField";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./ExerciseLog.sc";
import { useClient } from "react-supabase";
import { useTranslation } from "react-i18next";

function isNullOrUndefined(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return true;
  } else {
    return false;
  }
}

export type ExerciseLogProps = {
  weight: string;
  lastLogs?: Array<LogWorkoutTrackingViewType>;
  set: SetsOfExerciseViewType;
  log?: LogType;
  workoutTrackingId: number;
  refreshFunction?: () => void;
};

const parseToNumber = (value: string | number | undefined) => {
  if (value) {
    const parsed = typeof value == "string" ? parseFloat(value) : value;
    return !isNaN(parsed) ? parsed : undefined;
  } else {
    return undefined;
  }
};

export const ExerciseLog: React.FunctionComponent<ExerciseLogProps> = ({
  weight,
  set,
  lastLogs,
  log,
  workoutTrackingId,
  refreshFunction,
}: ExerciseLogProps) => {
  const client = useClient();
  const { t } = useTranslation();
  const [reps, setReps] = React.useState<number | undefined | null>(
    log?.total_reps
  );
  const [amount, setAmount] = React.useState<number | undefined | null>(
    log?.amount
  );
  const [skipped, setSkipped] = React.useState<boolean>(false);
  const [editAble, setEditAble] = React.useState<boolean>();

  React.useEffect(() => {
    if (log) {
      setEditAble(false);
    } else {
      setEditAble(true);
    }
    setReps(log?.total_reps);
    setAmount(log?.amount);
  }, [log]);

  const handleDone = (set_id: number | null, skipped: boolean) => {
    const isSkipped = skipped
      ? true
      : isNullOrUndefined(amount) || isNullOrUndefined(amount)
      ? true
      : false;
    if (set_id != null) {
      if (log) {
        const updateProps = {
          amount: isSkipped ? null : amount,
          total_reps: isSkipped ? null : reps,
          is_skipped: isSkipped,
        };
        client
          .from("log")
          .update(updateProps)
          .eq("log_id", log.log_id)
          .then((res) => {
            if (refreshFunction) {
              refreshFunction();
            }
          });
      } else {
        const newProps: LogTypeInsert = {
          amount: isSkipped ? null : amount,
          total_reps: isSkipped ? null : reps,
          is_skipped: isSkipped,
          set_id: set_id,
          workout_tracking_id: workoutTrackingId,
        };
        client
          .from("log")
          .insert(newProps)
          .then((res) => {
            if (res.error) {
              console.error("database error", res.error);
            } else {
              if (refreshFunction) {
                refreshFunction();
              }
            }
          });
      }
    }
  };

  return (
    <sc.StyledOuterContainer>
      <sc.StyledContainer>
        <sc.StyledInputContainer>
          <Badge
            text={
              (set.order_number != null
                ? set.order_number + 1
                : 0
              ).toString() ?? ""
            }
            type={set.is_alternative ? "yellow" : "lila"}
            isSmall
          />
          {skipped ? (
            <sc.StyledFieldContainer>
              <TextFormat>
                {t("training.exercise.skipped") ?? "skipped"}
              </TextFormat>
            </sc.StyledFieldContainer>
          ) : (
            <sc.StyledFieldContainer>
              {!editAble &&
                log &&
                (!isNullOrUndefined(log.total_reps) &&
                !isNullOrUndefined(log.amount) ? (
                  <TextFormat type={"body1Light"}>
                    {log.total_reps} x {log.amount} {weight}
                  </TextFormat>
                ) : (
                  <TextFormat type={"body1Light"}>
                    {t("training.exercise.skipped") ?? "skipped"}
                  </TextFormat>
                ))}
              {editAble && (
                <>
                  <NumberField
                    name={"Reps"}
                    theme={"lila"}
                    label={"Reps"}
                    labelId={"Reps"}
                    minLength={1}
                    onChange={(newVal) => setReps(parseToNumber(newVal))}
                    value={reps ?? undefined}
                    labelHidden
                    placeholder={set.min?.toString() ?? undefined}
                    hideErrorMessage
                  />
                  <TextFormat>
                    {t("training.exercise.reps") ?? "Reps"}
                  </TextFormat>
                  <NumberField
                    name={weight}
                    theme={"lila"}
                    label={weight}
                    labelId={weight}
                    minLength={1}
                    onChange={(newVal) => setAmount(parseToNumber(newVal))}
                    value={amount ?? undefined}
                    placeholder={set.amount?.toString() ?? undefined}
                    labelHidden
                    hideErrorMessage
                  />
                  <TextFormat>{weight}</TextFormat>
                </>
              )}
            </sc.StyledFieldContainer>
          )}
        </sc.StyledInputContainer>
        <sc.StyledEditButtonContainer>
          {!editAble ? (
            <IconButton
              icon={"editPenWhite"}
              type={"primary"}
              size={"sm"}
              bgColor={"Lila300"}
              onClick={() => setEditAble(true)}
            />
          ) : (
            <>
              <sc.SkipContainer>
                <IconButton
                  icon={"skip"}
                  type={"primary"}
                  size={"sm"}
                  bgColor={"White"}
                  onClick={() => handleDone(set.set_id, true)}
                />
                <sc.StyledSkipText type="fullName" marginBlock={0}>
                  {t("training.exercise.skip")}
                </sc.StyledSkipText>
              </sc.SkipContainer>
              <IconButton
                icon={"checkWhite"}
                type={"primary"}
                size={"sm"}
                bgColor={"Lila300"}
                onClick={() => handleDone(set.set_id, false)}
              />
            </>
          )}
        </sc.StyledEditButtonContainer>
      </sc.StyledContainer>
      <sc.LastLogContainer>
        {lastLogs &&
          lastLogs.map((setData) => {
            if (!setData.is_skipped) {
              return (
                <TextFormat marginBlock={0}>
                  {new Date(setData.end_time ?? "").toLocaleDateString()}{" "}
                  {setData.total_reps} x {setData.amount}
                  {weight}
                </TextFormat>
              );
            } else {
              return (
                <TextFormat marginBlock={0}>
                  {new Date(setData.end_time ?? "").toLocaleDateString()}{" "}
                  {t("training.exercise.skipped") ?? "skipped"}
                </TextFormat>
              );
            }
          })}
      </sc.LastLogContainer>
    </sc.StyledOuterContainer>
  );
};
