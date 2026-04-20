import { CardWorkout } from "@monorepo/common/components/base/cardWorkout/CardWorkout";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import {
  TrainingUserView,
  WorkoutType,
  WorkoutTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { Colors, getRandomColorByIndex } from "@monorepo/common/util/Colors";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import { useTrainingDatabase } from "@monorepo/common/util/hooks/useTrainingDatabase";
import { UpdateDataItem } from "@monorepo/common/util/Types";
import * as React from "react";
import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { ImageDefinitions } from "../../../util/Icons";
import { ActionMenuItem } from "../../base/actionButton/ActionButton";
import { BreadcrumbItemProps } from "../../base/breadcrumbs/Breadcrumbs";
import { Loading } from "../../base/loading/Loading";
import { PrimaryButton } from "../../base/primaryButton/PrimaryButton";
import {
  InputFieldChange,
  TrainingUnitOverview,
} from "../../layout/trainingUnitOverview/TrainingUnitOverview";
import * as sc from "./Training.sc";

const checkOrder = (workoutArr: Array<WorkoutType>) => {
  const updateData: Array<UpdateDataItem> = [];
  workoutArr.forEach((workout, index) => {
    if (workout.workout_index != index) {
      updateData.push({
        updateObject: {
          workout_index: index,
          workout_color: getRandomColorByIndex(index),
        },
        id: workout.workout_id,
      });
    }
  });
  return updateData.length > 0 ? updateData : undefined;
};

const orderByIndex = (a: WorkoutType, b: WorkoutType) => {
  if (a.workout_index > b.workout_index) {
    return 1;
  }
  if (a.workout_index < b.workout_index) {
    return -1;
  }
  return 0;
};

const fixIndices = (workoutArr: Array<EditedWorkoutType>) => {
  const newWorkoutArr: Array<EditedWorkoutType> = [];
  workoutArr.sort(orderByIndex);
  workoutArr.forEach((workout, index) => {
    newWorkoutArr.push({
      ...workout,
      workout_index: index,
      workout_color: getRandomColorByIndex(index),
    });
  });
  return newWorkoutArr;
};

const compareWorkouts = (
  oldWorkouts: Array<WorkoutType>,
  newWorkouts: Array<WorkoutType>
) => {
  const duplicatedWorkouts: Array<WorkoutType> = [];
  const updateData: Array<UpdateDataItem> = [];
  const deletedData: Array<number> = [];
  const insertRestdays: Array<WorkoutTypeInsert> = [];
  if (oldWorkouts == newWorkouts) {
    return {
      duplicatedWorkouts,
      updateData,
      deletedData,
      insertRestdays,
    };
  } else {
    newWorkouts.forEach((workout) => {
      const duplicatedWorkout = newWorkouts.find(
        (item) => item.workout_id == workout.workout_id
      );
      const oldWorkout = oldWorkouts.find(
        (item) => item.workout_id == workout.workout_id
      );
      if (
        duplicatedWorkout &&
        workout.workout_index > duplicatedWorkout.workout_index
      ) {
        duplicatedWorkouts.push(workout);
      } else if (oldWorkout) {
        updateData.push({
          id: workout.workout_id,
          updateObject: {
            workout_index: workout.workout_index,
            workout_color: workout.workout_color,
          },
        });
      } else {
        insertRestdays.push({
          is_restday: true,
          training_id: workout.training_id,
          workout_color: workout.workout_color,
          workout_index: workout.workout_index,
          workout_name: workout.workout_name,
        });
      }
    });
    oldWorkouts.forEach((workout) => {
      const newWorkout = newWorkouts.find(
        (item) => item.workout_id == workout.workout_id
      );
      if (!newWorkout) {
        deletedData.push(workout.workout_id);
      }
    });
    return {
      deletedData,
      updateData,
      duplicatedWorkouts,
      insertRestdays,
    };
  }
};

export type EditedWorkoutType = {
  duplicated: boolean;
} & WorkoutType;

export const Training: FunctionComponent = () => {
  /* @ts-ignore*/
  const state: { plan: TrainingUserView | undefined; plan_id: string } =
    useRouterState();
  const { user } = React.useContext(RouterContext);
  const [loading, setLoading] = React.useState<boolean>(false);
  const {
    deepCopyWorkout,
    insertRestdays,
    deleteWorkoutsById,
    updateWorkouts,
  } = useTrainingDatabase();
  const { fetchProfileImage, fetchUserData } = useProfileDatabase();
  const navigator = useNavigator();
  const client = useClient();
  const { t } = useTranslation();
  const [training, setTraining] = React.useState<TrainingUserView>();
  const [workouts, setWorkouts] = React.useState<Array<WorkoutType>>([]);
  const [editedWorkouts, setEditedWorkouts] = React.useState<
    Array<EditedWorkoutType>
  >([]);
  const [editMode, setEditMode] = React.useState<boolean>(false);
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [sharedPlanImage, setSharedPlanImage] = React.useState<string>();
  const [sharedPlanName, setSharedPlanName] = React.useState<string>();
  const [disableAddingNewExercise, setDisableAddingNewExercise] =
    React.useState(false);
  const [isWeekdays, setIsWeekdays] = React.useState(
    training?.training_type_id === 1 ? true : false
  );

  const breadCrumbs: Array<BreadcrumbItemProps> = [
    {
      label: "Plans",
      link: {
        linkTo: "Training",
      },
    },
    {
      label: training && training?.training_name ? training.training_name : "",
    },
  ];

  const actionMenuEdit: ActionMenuItem = {
    label: t("main.actionMenu.edit") ?? "Edit",
    actionIcon: "editPenGrey",
    onClick: () => {
      setEditMode(true);
      setEditedWorkouts(
        workouts?.map((workout) => {
          return { duplicated: false, ...workout };
        })
      );
    },
  };

  const actionMenuShare: ActionMenuItem = {
    label: t("main.actionMenu.sharePlan") ?? "Share Plan",
    actionIcon: "shareGrey",
    onClick: () =>
      navigator.navigate("SharePlan", {
        plan_id: training?.training_id,
        plan_name: training?.training_name,
      }),
  };

  async function getTrainingOfId(trainingId: string, userId: string) {
    const { data: trainings, error } = await client
      .from("training_user_view")
      .select("*")
      .eq("training_id", trainingId)
      .eq("user_id", userId);
    return { data: trainings, error };
  }

  async function getWorkoutsOfId(trainingId: number) {
    const { data: workouts, error } = await client
      .from("workout")
      .select("*")
      .eq("training_id", trainingId)
      .order("workout_index");
    return { data: workouts, error };
  }

  const handleEditSave = (values: InputFieldChange) => {
    setLoading(true);
    const {
      deletedData,
      updateData,
      duplicatedWorkouts,
      insertRestdays: newRestdays,
    } = compareWorkouts(workouts, editedWorkouts);

    Promise.all([
      deleteWorkoutsById(deletedData),
      insertRestdays(newRestdays),
      updateWorkouts(updateData),
      deepCopyWorkout(duplicatedWorkouts),
    ]).then(() => {
      setEditMode(false);
      if (
        training?.training_name != values.name ||
        values.individualFields?.training_type_id != training?.training_type_id
      ) {
        client
          .from("training")
          .update({
            training_name: values.name,
            training_type_id: values.individualFields?.training_type_id,
          })
          .eq("training_id", training?.training_id)
          .select("*")
          .then((res) => {
            if (res.data && user?.user_uid) {
              const trainingId = res.data[0].training_id;
              getTrainingOfId(trainingId, user?.user_uid).then((res) => {
                if (res.data) {
                  setTraining(res.data[0]);
                } else if (res.error) {
                  console.error("database", res.error);
                }
              });
            } else if (res.error) {
              console.error("database", res);
            }
            setLoading(false);
          });
      } else {
        setLoading(false);
      }
    });
  };

  const handleRestDay = () => {
    if (editedWorkouts) {
      const restday: WorkoutType = {
        is_restday: true,
        training_id: training?.training_id ?? 0,
        workout_color: getRandomColorByIndex(editedWorkouts.length),
        workout_index: editedWorkouts.length,
        workout_name: "Restday",
        created_at: Date.now().toLocaleString(),
        workout_id: 0,
        workout_notes: null,
      };
      setEditedWorkouts([...editedWorkouts, { ...restday, duplicated: false }]);
    }
  };

  React.useEffect(() => {
    setDisableAddingNewExercise(
      isWeekdays == true && editedWorkouts.length >= 7 ? true : false
    );
  }, [editedWorkouts, isWeekdays]);

  React.useEffect(() => {
    if (
      training?.creator_id != null &&
      training?.creator_id != user?.user_uid
    ) {
      fetchUserData(training.creator_id).then((res) => {
        if (res.data) {
          setSharedPlanName(res.data[0].username);
          if (res.data[0].picture_url != null) {
            fetchProfileImage(res.data[0].picture_url).then((imageRes) => {
              if (imageRes.data) {
                blobToBase64(imageRes.data).then(
                  (blobRes: string | ArrayBuffer | null) => {
                    if (typeof blobRes == "string") {
                      setSharedPlanImage(blobRes);
                    }
                  }
                );
              }
            });
          } else {
            setSharedPlanImage(ImageDefinitions.placeholderFitFriend);
          }
        }
      });
    }
  }, [training]);

  React.useEffect(() => {
    if (state.plan) {
      setTraining(state.plan);
    } else if (user?.user_uid && state.plan_id) {
      getTrainingOfId(state.plan_id, user.user_uid).then((res) => {
        if (res.data) {
          setTraining(res.data[0]);
        } else if (res.error) {
          setErrorMessage(res.error.message);
        }
      });
    } else {
      setErrorMessage(
        t("common.infoMessages.noAccess") ??
          "Sorry...It seems like you don't have access..."
      );
    }
  }, [state]);

  const fetchWorkouts = () => {
    if (training?.training_id) {
      getWorkoutsOfId(training.training_id).then((res) => {
        if (res.data) {
          const checkedResult = checkOrder(res.data);
          if (checkedResult) {
            handleUpdateOrder(checkedResult).then(() => {
              training.training_id &&
                getWorkoutsOfId(training.training_id).then((res) => {
                  if (res.data) {
                    setWorkouts(res.data);
                  } else if (res.error) {
                    setErrorMessage(res.error.message);
                  }
                });
            });
          } else {
            setWorkouts(res.data);
          }
        } else if (res.error) {
          setErrorMessage(res.error.message);
        }
      });
    }
  };

  async function handleUpdateOrder(checkedResult: Array<UpdateDataItem>) {
    for (const updateItem of checkedResult) {
      await client
        .from("workout")
        .update(updateItem.updateObject)
        .eq("workout_id", updateItem.id);
    }
  }

  React.useEffect(() => {
    fetchWorkouts();
    setIsWeekdays(training?.training_type_id === 1 ? true : false);
  }, [training, editMode]);

  React.useEffect(() => {
    setDisableAddingNewExercise(
      isWeekdays == true && workouts.length >= 7 ? true : false
    );
  }, [workouts, state]);

  const handleDuplicateWorkout = (duplicateWorkout: WorkoutType) => {
    if (!disableAddingNewExercise) {
      const newWorkouts = fixIndices([
        ...editedWorkouts,
        { ...duplicateWorkout, duplicated: true },
      ]);
      setEditedWorkouts(newWorkouts);
    }
  };

  const handleDeleteWorkout = (deleteWorkout: WorkoutType) => {
    const newWorkouts = fixIndices(
      editedWorkouts.filter((workout) => deleteWorkout != workout)
    );
    setEditedWorkouts(newWorkouts);
    setDisableAddingNewExercise(
      isWeekdays == true && newWorkouts.length >= 7 ? true : false
    );
  };

  const handleDown = (currentWorkout: WorkoutType) => {
    const workoutsAfter = editedWorkouts.find((item) => {
      if (currentWorkout.workout_index != null) {
        return item.workout_index == currentWorkout.workout_index + 1;
      }
    });
    if (workoutsAfter) {
      handleOrderChange(currentWorkout, workoutsAfter);
    }
  };

  const handleOrderChange = (
    currentWorkout: WorkoutType,
    otherWorkout: WorkoutType
  ) => {
    const updatedWorkouts = editedWorkouts.filter((exercise) => {
      if (otherWorkout == exercise || currentWorkout == exercise) {
        return false;
      } else {
        return true;
      }
    });
    const newExerciseBefore = {
      ...otherWorkout,
      workout_index: currentWorkout.workout_index,
      duplicated: false,
    };
    const newCurrentExercise = {
      ...currentWorkout,
      workout_index: otherWorkout.workout_index,
      duplicated: false,
    };
    updatedWorkouts.push(newCurrentExercise);
    updatedWorkouts.push(newExerciseBefore);
    updatedWorkouts.sort(orderByIndex);
    setEditedWorkouts(updatedWorkouts);
  };

  const handleUp = (currentWorkout: WorkoutType) => {
    const workoutsAfter = editedWorkouts.find((item) => {
      if (currentWorkout.workout_index != null) {
        return item.workout_index == currentWorkout.workout_index - 1;
      }
    });
    if (workoutsAfter) {
      handleOrderChange(currentWorkout, workoutsAfter);
    }
  };

  const bodyContent = (
    <>
      {workouts?.length === 0 && (
        <TextFormat type="body1Light">
          {t("training.training.noWorkoutsYet") ??
            "Currently there aren't any workouts in this plan..."}
        </TextFormat>
      )}
      {(workouts?.length > 0 || editedWorkouts.length > 0) && (
        <sc.StyledWorkoutContainer>
          {editMode
            ? editedWorkouts.map((workout, index) => {
                return (
                  <CardWorkout
                    workoutsLength={
                      editMode ? editedWorkouts.length : workouts.length
                    }
                    refreshFunction={() => fetchWorkouts()}
                    editMode={editMode}
                    trainingName={training?.training_name ?? ""}
                    trainingId={state.plan_id}
                    key={"workout-container-" + index}
                    trainingType={isWeekdays ? "weekdays" : "sequential"}
                    workout={workout}
                    handleDuplicate={handleDuplicateWorkout}
                    handleDeleteWorkout={handleDeleteWorkout}
                    disableAddingNewExercise={disableAddingNewExercise}
                    handleUp={handleUp}
                    handleDown={handleDown}
                  />
                );
              })
            : workouts.map((workout, index) => {
                return (
                  <CardWorkout
                    workoutsLength={
                      editMode ? editedWorkouts.length : workouts.length
                    }
                    refreshFunction={() => fetchWorkouts()}
                    editMode={editMode}
                    trainingName={training?.training_name ?? ""}
                    trainingId={state.plan_id}
                    key={"workout-container-" + index}
                    trainingType={isWeekdays ? "weekdays" : "sequential"}
                    workout={{ ...workout, duplicated: false }}
                    handleDuplicate={handleDuplicateWorkout}
                    handleDeleteWorkout={handleDeleteWorkout}
                    disableAddingNewExercise={disableAddingNewExercise}
                    handleUp={handleUp}
                    handleDown={handleDown}
                  />
                );
              })}
        </sc.StyledWorkoutContainer>
      )}
      {(workouts?.length === 0 || editMode) && !disableAddingNewExercise && (
        <sc.StyledButtonContainer>
          <sc.StyledLink
            withATag
            to={"CreateNewWorkout"}
            params={{
              plan_id: training?.training_id,
              next_index: workouts.length,
              plan_name: training?.training_name,
            }}
          >
            <PrimaryButton
              text={t("training.training.addWorkout") ?? "Add Workout"}
              type={"primary"}
              size={"md"}
              theme={"lila"}
            />
          </sc.StyledLink>
          {editMode && (
            <PrimaryButton
              text={t("training.training.addRestday") ?? "Add Restday"}
              type={"secondary"}
              size={"md"}
              theme={"lila"}
              onClick={handleRestDay}
            />
          )}
        </sc.StyledButtonContainer>
      )}
      {disableAddingNewExercise && (
        <TextFormat type="body1Light">
          {t("training.training.alreadyWorkoutsForEachDay") ??
            "You already have workouts assigned for each weekday..."}
        </TextFormat>
      )}
      {errorMessage && (
        <TextFormat customColor={Colors.WarningRed}>{errorMessage}</TextFormat>
      )}
    </>
  );

  if (loading) {
    return <Loading />;
  } else {
    return (
      <sc.StyledTrainingViewContainer>
        {training && (
          <TrainingUnitOverview
            workoutLength={editMode ? editedWorkouts.length : workouts.length}
            isWeekdays={isWeekdays}
            setIsWeekdays={setIsWeekdays}
            breadCrumbs={breadCrumbs}
            unitName={training?.training_name ?? ""}
            actionMenu={
              training.creator_id == user?.user_uid &&
              user?.role != "gymgroup_owner"
                ? [actionMenuEdit, actionMenuShare]
                : [actionMenuEdit]
            }
            editMode={editMode}
            planEditValues={{
              training_type_id: training.training_type_id,
            }}
            setEditMode={setEditMode}
            onEditModeSave={handleEditSave}
            individualComponent={
              <sc.StyledBadgeContainer>
                <sc.StyledBadge
                  type="lila"
                  text={
                    (training?.training_type_name == "sequential"
                      ? t("training.plan.Sequential")
                      : t("training.plan.Weekdays")) ?? ""
                  }
                />
                {sharedPlanImage && (
                  <>
                    <sc.StyledImageCropper>
                      <sc.StyledImage
                        src={sharedPlanImage}
                        alt="profile-image shared-plan"
                      />
                    </sc.StyledImageCropper>
                    <TextFormat type="smallBold">
                      {t("training.training.by") ?? "by"} {sharedPlanName}
                    </TextFormat>
                  </>
                )}
              </sc.StyledBadgeContainer>
            }
            bodyTitle={t("training.training.yourWorkouts") ?? "Your Workouts"}
            bodyContent={bodyContent}
            type="Plan"
          />
        )}
        {!training && (
          <>
            {/*TODO: loading and if it loads longer then something went wrong informationmessage */}
          </>
        )}
      </sc.StyledTrainingViewContainer>
    );
  }
};
