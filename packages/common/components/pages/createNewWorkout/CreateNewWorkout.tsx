import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextArea } from "@monorepo/common/components/base/form/textArea/TextArea";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import {
  WorkoutType,
  WorkoutTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors, getRandomColorByIndex } from "@monorepo/common/util/Colors";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import * as React from "react";
import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { Loading } from "../../base/loading/Loading";
import * as sc from "./CreateNewWorkout.sc";

export const CreateNewWorkout: FunctionComponent = () => {
  /* @ts-ignore*/
  const state: CreateNewWorkoutRouteParams = useRouterState();
  const { t } = useTranslation();
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const [workoutName, setWorkoutName] = React.useState<string>();
  const [notes, setNotes] = React.useState<string>();
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [successWorkout, setSuccessWorkout] = React.useState<WorkoutType>();
  const [valid, setValid] = React.useState<boolean>();
  const [loading, setLoading] = React.useState<boolean>(false);

  async function insertWorkout(newWorkout: WorkoutTypeInsert) {
    return await client.from("workout").insert([newWorkout]).select("*");
  }

  type InsertResponse = Awaited<ReturnType<typeof insertWorkout>>;

  const handleButtonClick = () => {
    setLoading(true);
    if (
      workoutName &&
      user &&
      state.plan_id != undefined &&
      state.next_index != undefined
    ) {
      const newWorkout: WorkoutTypeInsert = {
        workout_name: workoutName,
        training_id: state.plan_id,
        workout_color: getRandomColorByIndex(state.next_index),
        workout_index: state.next_index,
        workout_notes: notes,
      };
      insertWorkout(newWorkout).then((res: InsertResponse) => {
        if (res.data) {
          const workoutResponse = res.data as Array<WorkoutType>;
          if (workoutResponse[0]) {
            setLoading(false);
            setSuccessWorkout(workoutResponse[0]);
          } else {
            setLoading(false);
            setErrorMessage("Error");
          }
        } else if (res.error) {
          setLoading(false);
          setErrorMessage(res.error.message);
        }
      });
    }
    setLoading(false);
  };

  if (successWorkout) {
    return (
      <RedirectRoute
        to={"Workout"}
        params={{
          workout: successWorkout,
          workout_id: successWorkout.workout_id,
          plan_id: state.plan_id,
          plan_name: state.plan_name,
        }}
      />
    );
  } else if (loading) {
    return <Loading />;
  } else {
    return (
      <sc.StyledDiv bgColor={true}>
        <CancelButton to="Plan" params={{ plan_id: state.plan_id }} />
        <TextFormat type={"title"}>
          {t("training.createNewWorkout.titleCreateNewWorkout") ??
            "Create New Workout"}
        </TextFormat>
        <Form onValidationChange={setValid}>
          <FormSectionContainer numberSection={1} badgeColor={"lila"}>
            <TextField
              required
              onChange={setWorkoutName}
              label={
                t("training.createNewWorkout.workoutName") ?? "Workout Name"
              }
              labelId={"label-name-workout"}
              name={"label-name-workout"}
              value={workoutName}
            />
          </FormSectionContainer>
          <FormSectionContainer numberSection={2} badgeColor={"lila"}>
            <TextArea
              value={notes}
              onChange={setNotes}
              label={t("training.createNewWorkout.labelNotes") ?? "Notes"}
              labelId={"label-notes-workout"}
              name={"label-notes-workout"}
            />
          </FormSectionContainer>
          {errorMessage && (
            <TextFormat customColor={Colors.WarningRed}>
              {errorMessage}
            </TextFormat>
          )}
          <sc.ButtonContainer>
            <PrimaryButton
              text={t("training.createNewWorkout.addWorkout") ?? "Add Workout"}
              disabled={!valid}
              type={"primary"}
              size={"md"}
              theme={"lila"}
              onClick={handleButtonClick}
            />
          </sc.ButtonContainer>
        </Form>
      </sc.StyledDiv>
    );
  }
};
