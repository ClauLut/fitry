import { CardExercise } from "@monorepo/common/components/base/cardExercise/CardExercise";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import {
  ExercisesOfWorkoutViewType,
  MuscleGroupsWorkoutViewType,
  SetsOfExerciseViewType,
  WorkoutTrackingTypeInsert,
  WorkoutType,
} from "@monorepo/common/database/DataTypes";
import { Colors } from "@monorepo/common/util/Colors";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import * as React from "react";
import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { RouterContext } from "../../../router/RouteContainer";
import { useTrainingDatabase } from "../../../util/hooks/useTrainingDatabase";
import { UpdateDataItem } from "../../../util/Types";
import { ActionMenuItem } from "../../base/actionButton/ActionButton";
import { Badge } from "../../base/badge/Badge";
import { BreadcrumbItemProps } from "../../base/breadcrumbs/Breadcrumbs";
import { Loading } from "../../base/loading/Loading";
import { PrimaryButton } from "../../base/primaryButton/PrimaryButton";
import { Timer } from "../../base/timer/Timer";
import {
  InputFieldChange,
  TrainingUnitOverview,
} from "../../layout/trainingUnitOverview/TrainingUnitOverview";
import * as sc from "./Workout.sc";

const checkOrder = (exerciseArr: Array<ExercisesOfWorkoutViewType>) => {
  const updateData: Array<UpdateDataItem> = [];
  exerciseArr.forEach((exercise, index) => {
    if (exercise.order_number != index && exercise.exercise_id) {
      updateData.push({
        updateObject: { order_number: index },
        id: exercise.exercise_id,
      });
    }
  });
  return updateData.length > 0 ? updateData : undefined;
};

const orderByIndex = (
  a: ExercisesOfWorkoutViewType,
  b: ExercisesOfWorkoutViewType
) => {
  if (a.order_number != null && b.order_number != null) {
    if (a.order_number > b.order_number) {
      return 1;
    }
    if (a.order_number < b.order_number) {
      return -1;
    }
  }
  return 0;
};

const fixIndices = (exerciseArr: Array<EditedExercise>) => {
  const newWorkoutArr: Array<EditedExercise> = [];
  exerciseArr.sort(orderByIndex);
  exerciseArr.forEach((exercise, index) => {
    newWorkoutArr.push({
      ...exercise,
      order_number: index,
    });
  });
  return newWorkoutArr;
};

const compareExercises = (
  oldExercises: Array<ExercisesOfWorkoutViewType>,
  newExercises: Array<EditedExercise>
) => {
  const duplicatedData: Array<EditedExercise> = [];
  const updateData: Array<UpdateDataItem> = [];
  const deletedData: Array<{
    id: number;
    creator: string | null;
    exercise_id: number | null;
  }> = [];
  if (oldExercises == newExercises) {
    return {
      duplicatedData,
      updateData,
      deletedData,
    };
  } else {
    newExercises.forEach((exercise: EditedExercise) => {
      const oldExercise = oldExercises.find(
        (item) => item.workout_exercise_id == exercise.workout_exercise_id
      );
      if (exercise.duplicated) {
        duplicatedData.push(exercise);
      } else if (oldExercise && exercise.workout_exercise_id) {
        updateData.push({
          id: exercise.workout_exercise_id,
          updateObject: {
            order_number: exercise.order_number,
          },
        });
      }
    });
    oldExercises.forEach((exercise) => {
      const newExercise = newExercises.find(
        (item) => item.workout_exercise_id == exercise.workout_exercise_id
      );
      if (!newExercise && exercise.workout_exercise_id) {
        deletedData.push({
          id: exercise.workout_exercise_id,
          creator: exercise.creator_id,
          exercise_id: exercise.exercise_id,
        });
      }
    });
    return {
      deletedData,
      updateData,
      duplicatedData,
    };
  }
};

export type EditedExercise = {
  duplicated: boolean;
} & ExercisesOfWorkoutViewType;

export const Workout: FunctionComponent = () => {
  /*@ts-ignore*/
  const { workout, workout_id, plan_id, plan_name }: WorkoutRouteParams =
    useRouterState();
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const {
    deleteWorkoutsExercisesById,
    updateWorkoutExercises,
    deepCopyExercise,
  } = useTrainingDatabase();
  const [loading, setLoading] = React.useState(false);
  const [exercises, setExercises] = React.useState<
    Array<ExercisesOfWorkoutViewType>
  >([]);
  const [editedExercises, setEditedExercises] = React.useState<
    Array<EditedExercise>
  >([]);
  const [setsOfExerciseWorkout, setSetsOfExerciseWorkout] = React.useState<
    Array<SetsOfExerciseViewType>
  >([]);
  const [editMode, setEditMode] = React.useState<boolean>(false);
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [currentWorkout, setCurrentWorkout] = React.useState<WorkoutType>();
  const [workoutStarted, setWorkoutStarted] = React.useState<string>();
  const [workoutTrackingId, setWorkoutTrackingId] = React.useState<number>();
  const [muscleGroups, setMuscleGroups] = React.useState<Array<string>>();

  React.useEffect(() => {
    if (currentWorkout?.workout_id) {
      getWorkoutStarted(currentWorkout?.workout_id).then((res) => {
        if (res.data) {
          res.data.forEach((data) => {
            //TODO: check if it is ordered by start time
            if (data.end_time == null) {
              setWorkoutStarted(data.start_time);
              setWorkoutTrackingId(data.workout_tracking_id);
            }
          });
        }
      });
    }
  }),
    [currentWorkout];

  const actionMenu: ActionMenuItem = {
    label: "Edit",
    actionIcon: "editPenGrey",
    onClick: () => {
      setEditMode(true);
      setEditedExercises(
        exercises?.map((exercise) => {
          return { duplicated: false, ...exercise };
        })
      );
    },
  };

  const breadCrumbs: Array<BreadcrumbItemProps> = [
    {
      label: "Plans",
      link: {
        linkTo: "Training",
      },
    },
    {
      label: plan_name ?? "",
      link: {
        linkTo: "Plan",
        params: { plan_id: plan_id },
      },
    },
    {
      label:
        currentWorkout && currentWorkout?.workout_name
          ? currentWorkout.workout_name
          : "",
    },
  ];

  const handleEditSave = (values: InputFieldChange) => {
    setLoading(true);
    const { deletedData, updateData, duplicatedData } = compareExercises(
      exercises,
      editedExercises
    );

    Promise.all([
      deleteWorkoutsExercisesById(deletedData, user?.user_uid),
      updateWorkoutExercises(updateData),
      deepCopyExercise(duplicatedData),
    ]).then(() => {
      setEditMode(false);
      if (
        currentWorkout?.workout_name != values.name ||
        currentWorkout?.workout_notes != values.notes
      ) {
        client
          .from("workout")
          .update({
            workout_name: values.name,
            workout_notes: values.notes,
          })
          .eq("workout_id", workout_id)
          .select("*")
          .then((res) => {
            if (res.data) {
              setCurrentWorkout(res.data[0]);
            } else if (res.error) {
              console.error("database", console.error);
            }
            setLoading(false);
          });
      }
      setLoading(false);
    });
  };

  const handleDuplicateExercise = (
    duplicateExercise: ExercisesOfWorkoutViewType
  ) => {
    const newExercises = fixIndices([
      ...editedExercises,
      { ...duplicateExercise, duplicated: true },
    ]);
    setEditedExercises(newExercises);
  };
  const handleDeleteExercise = (deleteExercise: ExercisesOfWorkoutViewType) => {
    const newExercises = fixIndices(
      editedExercises.filter((exercise) => deleteExercise != exercise)
    );
    setEditedExercises(newExercises);
  };

  const handleDown = (currentExercise: EditedExercise) => {
    const exerciseAfter = editedExercises.find((item) => {
      if (currentExercise.order_number != null) {
        return item.order_number == currentExercise.order_number + 1;
      }
    });
    if (exerciseAfter) {
      handleOrderChange(currentExercise, exerciseAfter);
    }
  };

  const handleUp = (currentExercise: EditedExercise) => {
    const exerciseBefore = editedExercises.find((item) =>
      currentExercise.order_number != null
        ? item.order_number == currentExercise.order_number - 1
        : false
    );
    if (exerciseBefore) {
      handleOrderChange(currentExercise, exerciseBefore);
    }
  };

  const handleOrderChange = (
    currentExercise: EditedExercise,
    otherExercise: EditedExercise
  ) => {
    const updatedExercises = editedExercises.filter((exercise) => {
      if (otherExercise == exercise || currentExercise == exercise) {
        return false;
      } else {
        return true;
      }
    });
    const newExerciseBefore = {
      ...otherExercise,
      order_number: currentExercise.order_number,
    };
    const newCurrentExercise = {
      ...currentExercise,
      order_number: otherExercise.order_number,
    };
    updatedExercises.push(newCurrentExercise);
    updatedExercises.push(newExerciseBefore);
    updatedExercises.sort(orderByIndex);
    setEditedExercises(updatedExercises);
  };

  async function getMuscleGroupsOfId(workoutId: number) {
    const { data: muscleGroupData, error } = await client
      .from("muscle_groups_workout")
      .select("*")
      .eq("workout_id", workoutId);
    return { data: muscleGroupData, error };
  }

  async function getWorkoutOfId(workoutId: string) {
    const { data: workouts, error } = await client
      .from("workout")
      .select("*")
      .eq("workout_id", workoutId);
    return { data: workouts, error };
  }

  async function getExercises(workoutId: number) {
    const { data: currentExercises, error } = await client
      .from("exercises_of_workout")
      .select("*")
      .eq("workout_id", workoutId)
      .order("order_number");
    return { data: currentExercises, error };
  }

  async function getSetsOfExercise(workoutId: number) {
    const { data: setsOfExercises, error } = await client
      .from("sets_of_exercise")
      .select("*")
      .eq("workout_id", workoutId)
      .order("order_number");
    return { data: setsOfExercises, error };
  }

  async function getWorkoutStarted(workoutId: number) {
    const { data: startedWorkoutsOfExercises, error } = await client
      .from("workout_tracking")
      .select("*")
      .eq("workout_id", workoutId)
      .order("start_time");
    return { data: startedWorkoutsOfExercises, error };
  }

  function startWorkout(workoutId: number | undefined) {
    if (workoutId) {
      const startingTime = new Date().toISOString();
      const newData: WorkoutTrackingTypeInsert = {
        start_time: new Date().toISOString(),
        workout_id: workoutId,
        user_uid: user?.user_uid,
      };
      client
        .from("workout_tracking")
        .insert(newData)
        .select("*")
        .then((res) => {
          if (!res.error) {
            setWorkoutStarted(startingTime);
            setWorkoutTrackingId(res.data[0].workout_tracking_id);
          }
        });
    }
  }

  function finishWorkout() {
    if (workoutTrackingId) {
      client
        .from("workout_tracking")
        .update({ end_time: new Date().toISOString() })
        .eq("workout_tracking_id", workoutTrackingId)
        .then((res) => {
          if (!res.error) {
            setWorkoutStarted(undefined);
            setWorkoutTrackingId(undefined);
          }
        });
    }
  }

  const fetchExercises = () => {
    if (currentWorkout?.workout_id) {
      getExercises(currentWorkout.workout_id).then((exercisesRes) => {
        if (exercisesRes.data) {
          const orderCheck = checkOrder(exercisesRes.data);
          if (orderCheck) {
            handleUpdateOrder(orderCheck).then((res) => {
              getExercises(currentWorkout.workout_id).then(
                (refreshedExerciseRes) => {
                  if (refreshedExerciseRes.data) {
                    setExercises(refreshedExerciseRes.data);
                  } else if (refreshedExerciseRes.error) {
                    setErrorMessage(
                      t("training.workout.couldNotBeLoaded") ??
                        "Sorry! Something went wrong. Exercises could not be loaded..."
                    );
                    console.error(
                      refreshedExerciseRes.error,
                      "database error fetch exercises"
                    );
                  }
                }
              );
            });
          } else {
            setExercises(exercisesRes.data);
          }
        } else {
          setErrorMessage(
            t("training.workout.couldNotBeLoaded") ??
              "Sorry! Something went wrong. Exercises could not be loaded..."
          );
        }
      });
      getMuscleGroupsOfId(currentWorkout.workout_id).then((res) => {
        if (res.data) {
          const muscleGroups: Array<string> = [];
          res.data.forEach((item: MuscleGroupsWorkoutViewType) => {
            if (item.muscle_group_name) {
              muscleGroups.push(item.muscle_group_name);
            }
          });
          const filteredArray = muscleGroups.filter(
            (value, index, self) => self.indexOf(value) === index
          );
          setMuscleGroups(filteredArray);
        }
      });
    }
  };

  async function handleUpdateOrder(checkedResult: Array<UpdateDataItem>) {
    for (const updateItem of checkedResult) {
      await client
        .from("exercise")
        .update(updateItem.updateObject)
        .eq("exercise_id", updateItem.id);
    }
  }

  React.useEffect(() => {
    if (workout) {
      setCurrentWorkout(workout);
    } else if (workout_id) {
      getWorkoutOfId(workout_id).then((res) => {
        if (res.data) {
          setCurrentWorkout(res.data[0]);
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
  }, [workout, workout_id, plan_id]);

  React.useEffect(() => {
    fetchExercises();
  }, [currentWorkout, editMode]);

  React.useEffect(() => {
    //useReducer for sets of workout exercises
    if (exercises.length > 0 && currentWorkout && exercises[0].workout_id) {
      getSetsOfExercise(exercises[0].workout_id).then((setsRes) => {
        if (setsRes.data) {
          setSetsOfExerciseWorkout(setsRes.data);
        } else {
          setErrorMessage(
            t("training.workout.couldNotBeLoaded") ??
              "Sorry! Something went wrong. Exercises could not be loaded..."
          );
        }
      });
    }
  }, [exercises]);

  const bodyContent = (
    <>
      {errorMessage && (
        <TextFormat type="body1Light">{errorMessage}</TextFormat>
      )}
      {exercises?.length === 0 && (
        <TextFormat type="body1Light">
          {!errorMessage &&
            (t("training.workout.noExercisesYet") ??
              "Currently there aren't any exercises in this workout...")}
        </TextFormat>
      )}
      {exercises?.length > 0 && currentWorkout && (
        <sc.StyledWorkoutContainer>
          {editMode
            ? editedExercises.map((exercise, index) => {
                return (
                  <CardExercise
                    exercisesLength={
                      editMode ? editedExercises.length : exercises.length
                    }
                    refreshFunction={() => fetchExercises()}
                    workoutName={currentWorkout.workout_name}
                    editMode={editMode}
                    key={"exercise-card-" + index}
                    exercise={exercise}
                    exerciseName={exercise.exercise_name ?? ""}
                    sets={setsOfExerciseWorkout.filter(
                      (item) =>
                        item.workout_exercise_id == exercise.workout_exercise_id
                    )}
                    plan_id={plan_id}
                    plan_name={plan_name}
                    workoutTrackingId={workoutTrackingId}
                    handleDuplicate={handleDuplicateExercise}
                    handleDelete={handleDeleteExercise}
                    handleDown={handleDown}
                    handleUp={handleUp}
                  />
                );
              })
            : exercises.map((exercise, index) => {
                return (
                  <CardExercise
                    exercisesLength={
                      editMode ? editedExercises.length : exercises.length
                    }
                    refreshFunction={() => fetchExercises()}
                    workoutName={currentWorkout.workout_name}
                    editMode={editMode}
                    key={"exercise-card-" + index}
                    exercise={{ ...exercise, duplicated: false }}
                    exerciseName={exercise.exercise_name ?? ""}
                    sets={setsOfExerciseWorkout.filter(
                      (item) =>
                        item.workout_exercise_id == exercise.workout_exercise_id
                    )}
                    plan_id={plan_id}
                    plan_name={plan_name}
                    workoutTrackingId={workoutTrackingId}
                    handleDuplicate={handleDuplicateExercise}
                    handleDelete={handleDeleteExercise}
                    handleDown={handleDown}
                    handleUp={handleUp}
                  />
                );
              })}
        </sc.StyledWorkoutContainer>
      )}
      <sc.ButtonContainer>
        {(exercises?.length === 0 || editMode) && !workoutTrackingId && (
          <sc.StyledLink
            withATag
            to="CreateNewExercise"
            params={{
              workout_id: currentWorkout?.workout_id,
              plan_id: plan_id,
              plan_name,
              next_exercise_index: exercises.length,
            }}
          >
            <PrimaryButton
              text={t("training.workout.addExercise") ?? "Add Exercise"}
              type={"primary"}
              size={"md"}
              theme={"lila"}
            />
          </sc.StyledLink>
        )}
        {errorMessage && (
          <TextFormat customColor={Colors.WarningRed}>
            {errorMessage}
          </TextFormat>
        )}
        {!editMode && !workoutStarted && (
          <PrimaryButton
            text={t("training.workout.startWorkout") ?? "START WORKOUT"}
            type={"secondary"}
            size={"md"}
            theme={"lila"}
            onClick={() => startWorkout(currentWorkout?.workout_id)}
          />
        )}
        {!editMode && workoutStarted && (
          <PrimaryButton
            text={t("training.workout.finishWorkout") ?? "FINISH WORKOUT"}
            type={"primary"}
            size={"md"}
            theme={"lila"}
            onClick={finishWorkout}
          />
        )}
      </sc.ButtonContainer>
    </>
  );

  const muscleGroupBadges = (
    <sc.StyledMuscleGroupsView>
      {muscleGroups?.map((muscleGroup) => {
        return <Badge type="lila" text={muscleGroup} />;
      })}
    </sc.StyledMuscleGroupsView>
  );

  if (loading) {
    return <Loading />;
  } else {
    return (
      <TrainingUnitOverview
        type={"Workout"}
        breadCrumbs={breadCrumbs}
        setEditMode={setEditMode}
        editMode={editMode}
        unitName={currentWorkout?.workout_name ?? ""}
        actionMenu={!workoutTrackingId ? [actionMenu] : []}
        onEditModeSave={handleEditSave}
        individualComponent={
          muscleGroups && muscleGroups?.length > 0
            ? muscleGroupBadges
            : undefined
        }
        bodyTitle={"Exercises"}
        nextToBodyTitleComponent={
          <>{workoutStarted && <Timer startingTime={workoutStarted} />}</>
        }
        bodyContent={bodyContent}
        unitNotes={currentWorkout?.workout_notes ?? undefined}
      />
    );
  }
};
