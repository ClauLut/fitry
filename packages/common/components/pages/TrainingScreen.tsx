import { CardTraining } from "@monorepo/common/components/base/cardTraining/CardTraining";
import { Tabset } from "@monorepo/common/components/base/tabset/Tabset";
import { TrainingUserView } from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import styled from "styled-components";
import { groupBy } from "../../util/Helpers";
import { useTrainingDatabase } from "../../util/hooks/useTrainingDatabase";
import {
  BORDER_RADIUS_CONTAINER,
  TRAINING_OVERVIEW_CONTAINER,
} from "../../util/Styles";
import { UpdateDataItem } from "../../util/Types";
import {
  ActionButton,
  ActionMenuItem,
} from "../base/actionButton/ActionButton";
import { IconButton } from "../base/iconButton/IconButton";
import { Loading } from "../base/loading/Loading";
import { PrimaryButton } from "../base/primaryButton/PrimaryButton";
import { TextFormat } from "../base/textFormat/TextFormat";
import { Link } from "../essentials/link/Link";
import { View } from "../essentials/view/View";

type StyledDivProps = {
  bgColor: boolean;
};

const StyledDiv = styled(View)<StyledDivProps>`
  ${TRAINING_OVERVIEW_CONTAINER}
`;

const StyledLink = styled(Link)`
  background: none;
  border: none;
`;

const StyledPlansContainer = styled(View)`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const StyledHeadingContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

type ProgressLineContainerProps = {
  bgColor?: string;
};
const StyledProgressLineContainer = styled(View)<ProgressLineContainerProps>`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  justify-content: center;
  border-radius: ${BORDER_RADIUS_CONTAINER};
  ${(props) => props.bgColor && `background-color: ${props.bgColor};`}
`;

export const ButtonContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 0.5rem;
`;

type ProgressDataType = {
  exerciseName?: string;
  exercisePercentage?: number;
  exerciseAmount?: number;
};

const compareTrainings = (
  oldTrainings: Array<TrainingUserView>,
  newTrainings: Array<TrainingDuplicateType>
) => {
  const duplicatedData: Array<TrainingDuplicateType> = [];
  const updateData: Array<UpdateDataItem> = [];
  const deletedData: Array<number> = [];
  if (oldTrainings == newTrainings) {
    return {
      duplicatedData,
      updateData,
      deletedData,
    };
  } else {
    newTrainings.forEach((training) => {
      if (training.duplicated) {
        duplicatedData.push(training);
      }
    });
    oldTrainings.forEach((training) => {
      const newTraining = newTrainings.find(
        (item) => item.training_id == training.training_id
      );
      if (!newTraining && training.training_id) {
        deletedData.push(training.training_id);
      }
    });
    return {
      deletedData,
      updateData,
      duplicatedData,
    };
  }
};

type TrainingDuplicateType = {
  duplicated: boolean;
} & TrainingUserView;

export const TrainingScreen: FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const [trainings, setTrainings] = React.useState<Array<TrainingUserView>>();
  const [editedTrainings, setEditedTrainings] =
    React.useState<Array<TrainingDuplicateType>>();
  const client = useClient();
  const tabOverview = t("training.trainingOverview.tabOverview") ?? "Overview";
  const tabProgress = t("training.trainingOverview.tabProgress") ?? "Progress";
  const tabs = [{ name: tabOverview }, { name: tabProgress }];
  const [activeTab, setActiveTab] = React.useState<number>(0);
  const [editMode, setEditMode] = React.useState<boolean>(false);
  const [progressData, setProgressData] = React.useState<ProgressDataType>();
  const [totalWorkoutsAmount, setTotalWorkoutsAmount] =
    React.useState<number>();
  const [increasedWeight, setIncreasedWeight] = React.useState<number>();
  const [loading, setLoading] = React.useState<boolean>();
  const { deleteTrainingsById, updateTrainings, deepCopyTraining } =
    useTrainingDatabase();

  React.useEffect(() => {
    const trainingIds = trainings?.map((item) => item.training_id).join(",");
    const date = new Date();
    const firstDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      1,
      2
    ).toISOString();
    const firstDayLastMonth = new Date(
      date.getFullYear(),
      date.getMonth() - 1,
      1,
      1
    ).toISOString();
    const lastDay = new Date(
      date.getFullYear(),
      date.getMonth() + 1,
      0,
      25,
      59
    ).toISOString();
    const lastDayLastMonth = new Date(
      date.getFullYear(),
      date.getMonth(),
      0,
      25,
      59
    ).toISOString();
    if (trainingIds) {
      client
        .from("workout_tracking_training")
        .select("*")
        .filter("training_id", "in", `(${trainingIds})`)
        .gt("start_time", firstDay)
        .lt("start_time", lastDay)

        .then((res) => {
          if (res.data) {
            setTotalWorkoutsAmount(res.data.length);
            client
              .from("workout_tracking_training")
              .select("*")
              .filter("training_id", "in", `(${trainingIds})`)
              .lt("start_time", lastDayLastMonth)
              .gt("start_time", firstDayLastMonth)
              .then((lastMonthRes) => {
                if (lastMonthRes.data) {
                  const lastMonthWorkoutTrackingIds = lastMonthRes.data
                    .map((item) => item.workout_tracking_id)
                    .join(",");
                  const currentMonthWorkoutTrackingIds = res.data
                    .map((item) => item.workout_tracking_id)
                    .join(",");

                  client
                    .from("log")
                    .select("amount")
                    .filter(
                      "workout_tracking_id",
                      "in",
                      `(${currentMonthWorkoutTrackingIds})`
                    )
                    .then((logRes) => {
                      if (logRes) {
                        let currentLogSum = 0;
                        logRes.data?.forEach(
                          (item) => (currentLogSum += item.amount)
                        );
                        client
                          .from("log")
                          .select("amount")
                          .filter(
                            "workout_tracking_id",
                            "in",
                            `(${lastMonthWorkoutTrackingIds})`
                          )
                          .then((logResLastMonth) => {
                            if (logResLastMonth) {
                              let lastMonthLogSum = 1;
                              logResLastMonth.data?.forEach(
                                (item) => lastMonthLogSum + item.amount
                              );

                              if (lastMonthRes.data.length != 0) {
                                const percentage =
                                  (100 * (currentLogSum / res.data.length)) /
                                  (lastMonthLogSum / lastMonthRes.data.length);
                                setIncreasedWeight(
                                  Math.round(percentage - 100)
                                );
                              }
                            }
                          });
                      }
                    });
                }
              });
          }
        });
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 1);
      client
        .from("workout_tracking_training")
        .select("workout_tracking_id")
        .filter("training_id", "in", `(${trainingIds})`)
        .lt("start_time", new Date().toISOString())
        .gt("start_time", startDate.toISOString())
        .then((lastMonthRes) => {
          if (lastMonthRes.data) {
            const lastMonthTrackingIds = lastMonthRes.data
              .map((item) => item.workout_tracking_id)
              .join(",");
            client
              .from("progress_exercise_logs")
              .select("*")
              .filter("workout_tracking_id", "in", `(${lastMonthTrackingIds})`)
              .order("log_id")
              .then((progressRes) => {
                if (progressRes.data) {
                  const groupByExercise = groupBy(
                    progressRes.data,
                    "exercise_id"
                  );
                  let highestDifference = 0;
                  let highestDifferenceExercise;
                  let highestAmount = 0;
                  Object.entries(groupByExercise).forEach(([key, value]) => {
                    const firstItem = groupByExercise[key][0];
                    const lastItem =
                      groupByExercise[key][groupByExercise[key].length - 1];
                    const percentageDiff =
                      (lastItem.amount * 100) / firstItem.amount - 100;
                    if (
                      lastItem.amount != null &&
                      firstItem.amount != null &&
                      percentageDiff > highestDifference
                    ) {
                      highestDifference = percentageDiff;
                      highestDifferenceExercise = lastItem.exercise_name;
                      highestAmount = lastItem.amount - firstItem.amount;
                    }
                  });
                  if (highestDifference > 0) {
                    setProgressData({
                      exerciseName: highestDifferenceExercise,
                      exercisePercentage: Math.round(highestDifference),
                      exerciseAmount: highestAmount,
                    });
                  }
                }
              });
          }
        });
    }
  }, [user, trainings]);

  async function getTrainingView() {
    const { data: trainings, error } = await client
      .from("training_user_view")
      .select("*")
      .eq("user_id", user?.user_uid);
    return { data: trainings, error };
  }

  const actionMenu: ActionMenuItem = {
    label: t("main.actionMenu.edit") ?? "Edit",
    actionIcon: "editPenGrey",
    onClick: () => {
      setEditMode(true);
      setEditedTrainings(
        trainings?.map((training) => {
          return { duplicated: false, ...training };
        })
      );
    },
  };

  const handleEditSave = () => {
    setLoading(true);
    if (trainings && editedTrainings) {
      const { deletedData, updateData, duplicatedData } = compareTrainings(
        trainings,
        editedTrainings
      );
      const allPromises = [
        deleteTrainingsById(deletedData, user?.user_uid),
        updateTrainings(updateData),
      ];
      duplicatedData.forEach(
        (data) =>
          data.training_id &&
          user?.user_uid &&
          allPromises.push(deepCopyTraining(data.training_id, user?.user_uid))
      );
      Promise.all(allPromises).then(() => {
        setEditMode(false);
        setLoading(false);
      });
    }
  };

  const refreshTrainings = () => {
    getTrainingView().then((res) => {
      if (res.data) {
        setTrainings(res.data);
      }
    });
  };

  React.useEffect(() => {
    refreshTrainings();
  }, [user, editMode]);

  const handleDeletePlan = (deleteTraining: TrainingUserView) => {
    const newTrainings = editedTrainings?.filter(
      (training) => deleteTraining != training
    );
    setEditedTrainings(newTrainings);
  };

  const handleDuplicatePlan = (duplicateTraining: TrainingUserView) => {
    if (editedTrainings) {
      setEditedTrainings([
        ...editedTrainings,
        { ...duplicateTraining, duplicated: true },
      ]);
    }
  };

  if (loading) {
    return <Loading />;
  } else {
    return (
      <StyledDiv bgColor={true}>
        <TextFormat type="title" marginBlock={30}>
          Hey, {user?.firstname}!
        </TextFormat>
        <TextFormat type="subheading1Light" marginBlock={20}>
          {t("training.trainingOverview.readyForAChallenge") ??
            "Ready for a challenge?"}
        </TextFormat>
        <Tabset
          tabs={tabs}
          active={activeTab}
          setActiveTab={setActiveTab}
          color={Colors.Lila500}
        />
        {activeTab === 0 && (
          <>
            <StyledHeadingContainer>
              <TextFormat
                type="subheading1Regular"
                customColor={Colors.Lila500}
                marginBlock={20}
              >
                {t("training.trainingOverview.yourPlans") ?? "Your Plans"}
              </TextFormat>
              {!editMode && (
                <ActionButton
                  type={"primary"}
                  numOptions={0}
                  options={[actionMenu]}
                  icon={"action"}
                  bgColorIcon={"Lila300"}
                />
              )}
              {editMode && (
                <IconButton
                  icon={"checkWhite"}
                  size={"base"}
                  type={"primary"}
                  bgColor={"Lila300"}
                  onClick={handleEditSave}
                />
              )}
            </StyledHeadingContainer>
            {(editMode ? editedTrainings : trainings)?.length === 0 && (
              <TextFormat type="body1Light">
                {t("training.trainingOverview.noPlans") ??
                  "Currently there aren't any plans..."}
              </TextFormat>
            )}
            <StyledPlansContainer>
              {(editMode ? editedTrainings : trainings)?.map(
                (training: TrainingUserView, index) => {
                  return (
                    <CardTraining
                      refreshFunction={() => refreshTrainings()}
                      editMode={editMode}
                      trainingPlan={training}
                      key={
                        training.training_name +
                        "-" +
                        user?.username +
                        "-" +
                        index
                      }
                      handleDelete={handleDeletePlan}
                      handleDuplicate={handleDuplicatePlan}
                    />
                  );
                }
              )}
            </StyledPlansContainer>
            <ButtonContainer>
              <StyledLink withATag to={"CreateNewPlan"}>
                <PrimaryButton
                  type="primary"
                  text={
                    t("training.trainingOverview.createNewPlan") ??
                    "Create new Plan"
                  }
                  size={"md"}
                  theme={"lila"}
                />
              </StyledLink>
            </ButtonContainer>
          </>
        )}
        {activeTab === 1 && (
          <>
            {totalWorkoutsAmount != 0 && (
              <View id="inner-container-progress">
                <StyledProgressLineContainer>
                  <TextFormat type={"subheading1Light"}>
                    {t("training.trainingOverview.totalOf") ??
                      "You did a total of"}
                  </TextFormat>
                  <TextFormat type={"headline"} customColor={Colors["Lila300"]}>
                    {totalWorkoutsAmount}
                  </TextFormat>
                  <TextFormat type={"subheading1Light"}>
                    {t("training.trainingOverview.workoutsThisMonth") ??
                      "workouts this month."}
                  </TextFormat>
                </StyledProgressLineContainer>
                {increasedWeight && increasedWeight > 0 && (
                  <StyledProgressLineContainer>
                    <TextFormat type={"subheading1Light"}>
                      {t("training.trainingOverview.comparingTo") ??
                        "Comparing to last month, you increased your weights by"}
                    </TextFormat>
                    <TextFormat
                      type={"headline"}
                      customColor={Colors["Lila300"]}
                    >
                      {increasedWeight} %
                    </TextFormat>
                  </StyledProgressLineContainer>
                )}
                <StyledProgressLineContainer bgColor={Colors.Lila500}>
                  <TextFormat type={"title"} customColor={Colors["White"]}>
                    {t("training.trainingOverview.congrats") ?? "Congrats!"}
                  </TextFormat>
                </StyledProgressLineContainer>
                {progressData && (
                  <>
                    <StyledProgressLineContainer>
                      <TextFormat type={"subheading1Light"}>
                        {t("training.trainingOverview.exerciseMostProgress") ??
                          "The exercise you made the most progress in one month:"}
                      </TextFormat>
                      <TextFormat
                        type={"headline"}
                        customColor={Colors["Lila300"]}
                      >
                        {progressData.exerciseName}
                      </TextFormat>
                      <TextFormat
                        type={"title"}
                        customColor={Colors.Grey400}
                      ></TextFormat>
                    </StyledProgressLineContainer>
                    <StyledProgressLineContainer>
                      <TextFormat type={"title"}>
                        {progressData.exercisePercentage} %
                      </TextFormat>
                      <TextFormat type={"title"}>
                        {progressData.exerciseAmount} kg
                      </TextFormat>
                    </StyledProgressLineContainer>
                  </>
                )}
              </View>
            )}
            {totalWorkoutsAmount == 0 && (
              <TextFormat type={"subheading1Light"}>
                {t("training.trainingOverview.trackAWorkout") ??
                  "Track a workout this month and your progress will be displayed soon..."}
              </TextFormat>
            )}
          </>
        )}
      </StyledDiv>
    );
  }
};
