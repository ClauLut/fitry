import { BadgeCheckBox } from "@monorepo/common/components/base/badge/BadgeCheckBox";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { View } from "@monorepo/common/components/essentials/view/View";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import {
  TrainingType,
  TrainingTypeInsert,
  TrainingUserypeInsert,
} from "@monorepo/common/database/DataTypes";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { Loading } from "../../base/loading/Loading";
import * as sc from "./CreateNewPlan.sc";

export const CreateNewPlan: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const labelInputField =
    t("training.createNewPlan.labelPlanName") ?? "Plan name";
  const headingTypeSplitWorkouts =
    t("training.createNewPlan.headingTypeSplitWorkouts") ??
    "Type to split your workouts...";
  const weekdayDescription =
    t("training.createNewPlan.weekdayDescription") ??
    "If you schedule your training by weekdays... e.g Every Monday - “Shoulder, Biceps, Back”-Day";
  const sequentialDescription =
    t("training.createNewPlan.sequentialDescription") ??
    "If you have a fixed order for your workouts...... e.g Day 1: “Back”, Day 2: “Legs”";
  const labelWeekdays = t("training.plan.Weekdays") ?? "weekdays";
  const labelSequential = t("training.plan.Sequential") ?? "sequential";
  const labelCreate =
    t("training.createNewPlan.createNewPlanButton") ?? "Create New Plan";
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const [name, setName] = React.useState<string>();
  const [isWeekdays, setIsWeekdays] = React.useState(true);
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [successPlan, setSuccessPlan] = React.useState<number>();
  const [valid, setValid] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<boolean>(false);

  async function insertTraining(newPlan: TrainingTypeInsert) {
    return await client.from("training").insert([newPlan]).select();
  }

  async function insertTrainingUser(newData: TrainingUserypeInsert) {
    return await client.from("training_user").insert([newData]);
  }

  async function getTrainingView(trainingId: number, userId: string) {
    const { data: trainings, error } = await client
      .from("training_user_view")
      .select("*")
      .eq("training_id", trainingId)
      .eq("user_id", userId);
    return { data: trainings, error };
  }

  type InsertResponse = Awaited<ReturnType<typeof insertTraining>>;

  const handleButtonClick = () => {
    setLoading(true);
    if (name && user) {
      const newPlan: TrainingTypeInsert = {
        training_name: name,
        creator_id: user.user_uid,
        training_type_id: isWeekdays ? 1 : 2,
      };
      insertTraining(newPlan).then((res: InsertResponse) => {
        if (res.data) {
          const trainingResponse = res.data as Array<TrainingType>;
          if (trainingResponse[0]) {
            const newTrainingUser: TrainingUserypeInsert = {
              training_id: trainingResponse[0].training_id,
              user_id: user.user_uid,
            };
            insertTrainingUser(newTrainingUser).then(({ data, error }) => {
              if (error) {
                setLoading(false);
                setErrorMessage(error.message);
              } else {
                getTrainingView(
                  trainingResponse[0].training_id,
                  user.user_uid
                ).then(({ data, error }) => {
                  if (data && data[0]) {
                    setLoading(false);
                    setSuccessPlan(data[0]);
                  } else if (error) {
                    setLoading(false);
                    setErrorMessage(error.message);
                  }
                });
              }
            });
          }
          setLoading(false);
        } else if (res.error) {
          setErrorMessage(res.error.message);
          setLoading(false);
        }
      });
    }
  };
  if (successPlan) {
    return <RedirectRoute to={"Plan"} params={{ plan: successPlan }} />;
  } else if (loading) {
    return <Loading />;
  } else {
    return (
      <sc.StyledDiv bgColor={true}>
        <CancelButton to="Training" />
        <TextFormat type={"title"}>
          {isWeekdays
            ? t("training.createNewPlan.createNewWeekdayPlan") ??
              "Create New Weekday Plan"
            : t("training.createNewPlan.createNewSequentialPlan") ??
              "Create New Sequential Plan"}
        </TextFormat>
        <Form onValidationChange={setValid}>
          <FormSectionContainer numberSection={1} badgeColor={"lila"}>
            <TextField
              required
              onChange={setName}
              label={labelInputField}
              labelId={"label-name-plan"}
              name={"label-name-plan"}
              value={name}
            />
          </FormSectionContainer>
          <FormSectionContainer numberSection={2} badgeColor={"lila"}>
            <View>
              <TextFormat type="body1Light">
                {headingTypeSplitWorkouts}
              </TextFormat>
              <sc.StyledSelectContainer>
                <sc.StyledSelectItem>
                  <BadgeCheckBox
                    text={labelWeekdays}
                    type={"lila"}
                    checked={isWeekdays}
                    setChecked={() => setIsWeekdays(true)}
                  />
                  <TextFormat type="smallRegular">
                    {weekdayDescription}
                  </TextFormat>
                </sc.StyledSelectItem>
                <sc.StyledSelectItem>
                  <BadgeCheckBox
                    text={labelSequential}
                    type={"lila"}
                    checked={!isWeekdays}
                    setChecked={() => setIsWeekdays(false)}
                  />
                  <TextFormat type="smallRegular">
                    {sequentialDescription}
                  </TextFormat>
                </sc.StyledSelectItem>
              </sc.StyledSelectContainer>
            </View>
          </FormSectionContainer>
          {errorMessage && (
            <TextFormat customColor={Colors.WarningRed}>
              {errorMessage}
            </TextFormat>
          )}
          <sc.ButtonContainer>
            <PrimaryButton
              type={"primary"}
              disabled={!valid}
              text={labelCreate}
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
