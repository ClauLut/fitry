import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { MultipleValueCheckBox } from "@monorepo/common/components/base/form/multipleValueCheckBox/MultipleValueCheckBox";
import {
  TrainingSet,
  TrainingSetState,
} from "@monorepo/common/components/base/trainingSet/TrainingSet";
import {
  ExerciseType,
  ExerciseTypeInsert,
  SetTypeInsert,
  WorkoutExerciseTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { CreateNewExerciseRouteParams } from "@monorepo/common/router/RootStackParamList";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import * as React from "react";
import { useClient } from "react-supabase";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { TextArea } from "@monorepo/common/components/base/form/textArea/TextArea";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import * as sc from "./CreateNewExercise.sc";
import { useTranslation } from "react-i18next";
import { Loading } from "../../base/loading/Loading";

const isCustomInput = (userInput: string, options: Array<OptionType>) => {
  return options.find(
    (option) => option.label == userInput || option.value == userInput
  )
    ? false
    : true;
};

export const CreateNewExercise: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const labelSelectExercise =
    t("training.createNewExercise.labelSelectExercise") ??
    "Select exercise or create one...";
  const labelMuscleGroups =
    t("training.createNewExercise.labelMuscleGroups") ?? "Muscle Groups";
  const labelNotes = t("training.createNewExercise.labelNotes") ?? "Notes";
  const labelAlternativeExercise =
    t("training.createNewExercise.labelAlternativeExercise") ??
    "Alternative exercise";
  const labelAlternativeExerciseName =
    t("training.createNewExercise.labelAlternativeName") ??
    "Alternative exercise name";
  const buttonLabelAlternative =
    t("training.createNewExercise.buttonLabelAlternative") ??
    "Add alternative exercise";
  const labelSaveNewExercise =
    t("training.createNewExercise.buttonLabelSave") ?? "Save New Exercise";
  const infoTextAlternative =
    t("training.createNewExercise.infoTextAlternative") ??
    "Your favourite machine or tool to execute your exercise is often busy? Click here to add an alternative to record your training...";
  /*@ts-ignore*/
  const state: CreateNewExerciseRouteParams = useRouterState();
  const client = useClient();
  const [name, setName] = React.useState<string>("");
  const [notes, setNotes] = React.useState<string>("");
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [muscleGroups, setMuscleGroups] = React.useState<
    Array<string> | string
  >([]);
  const [successExercise, setSuccessExercise] = React.useState<number>();
  const [options, setOptions] = React.useState<Array<OptionType>>([]);
  const [muscleGroupOptions, setMuscleGroupOptions] = React.useState<
    Array<OptionType>
  >([]);
  const [valid, setValid] = React.useState<boolean>();
  const [isNewExercise, setIsNewExercise] = React.useState<boolean>(false);
  const [sets, setSets] = React.useState<TrainingSetState>();

  //alternative Exercise
  const [alternativeOpen, setAlternativeOpen] = React.useState<boolean>();
  const [alternativeName, setAlternativeName] = React.useState<string>("");
  const [alternativeSets, setAlternativeSets] =
    React.useState<TrainingSetState>();
  const [loading, setLoading] = React.useState<boolean>(false);

  async function getExercises() {
    return await client.from("exercise_options").select("*");
  }

  async function getMuscleGroups() {
    return await client.from("muscle_group").select("*");
  }

  const handleAlternativeExerciseUsed = (newlyExercise_id: number) => {
    if (isCustomInput(alternativeName, options)) {
      //alternative is new exercise
      const newAlternativeExercise: ExerciseTypeInsert = {
        exercise_name: alternativeName,
        creator_id: user?.user_uid,
      };
      insertNewExercise(newAlternativeExercise).then(
        (alternativeExerciseRes) => {
          if (alternativeExerciseRes.data) {
            const alternateExerciseData = alternativeExerciseRes.data[0];
            insertWorkoutExercise(
              newlyExercise_id,
              notes,
              state.workout_id,
              alternateExerciseData.exercise_id
            ).then((workoutExerciseRes) => {
              if (workoutExerciseRes.data) {
                const workout_exercise_id =
                  workoutExerciseRes.data[0].workout_exercise_id;
                insertSets(workout_exercise_id, sets, false).then((setsRes) => {
                  if (setsRes.data) {
                    insertSets(workout_exercise_id, alternativeSets, true).then(
                      (alternateSetsRes) => {
                        if (alternateSetsRes.data) {
                          setSuccessExercise(1);
                          setLoading(false);
                        } else if (alternateSetsRes.error) {
                          console.error(
                            workoutExerciseRes.error,
                            "ERROR Database"
                          );
                          setLoading(false);
                        }
                      }
                    );
                  } else if (setsRes.error) {
                    console.error(workoutExerciseRes.error, "ERROR Database");
                    setLoading(false);
                  }
                });
              } else if (workoutExerciseRes.error) {
                console.error(workoutExerciseRes.error, "ERROR Database");
                setLoading(false);
              }
            });
          } else if (alternativeExerciseRes.error) {
            console.error(alternativeExerciseRes.error, "ERROR Database");
            setLoading(false);
          }
        }
      );
    } else {
      //alternative is NOT a new exercise
      insertWorkoutExercise(
        newlyExercise_id,
        notes,
        state.workout_id,
        parseInt(alternativeName)
      ).then((workoutExerciseRes) => {
        if (workoutExerciseRes.data) {
          const workout_exercise_id =
            workoutExerciseRes.data[0].workout_exercise_id;
          insertSets(workout_exercise_id, sets, false).then((setsRes) => {
            if (setsRes.data) {
              insertSets(workout_exercise_id, alternativeSets, true).then(
                (alternateSetsRes) => {
                  if (alternateSetsRes.data) {
                    setSuccessExercise(1);
                    setLoading(false);
                  } else if (alternateSetsRes.error) {
                    console.error(workoutExerciseRes.error, "ERROR Database");
                    setLoading(false);
                  }
                }
              );
            } else if (setsRes.error) {
              console.error(workoutExerciseRes.error, "ERROR Database");
              setLoading(false);
            }
          });
        } else if (workoutExerciseRes.error) {
          console.error(workoutExerciseRes.error, "ERROR Database");
          setLoading(false);
        }
      });
    }
  };

  const handleAlternativeExerciseNotUsed = (newlyExercise_id: number) => {
    insertWorkoutExercise(newlyExercise_id, notes, state.workout_id).then(
      (workoutExerciseRes) => {
        if (workoutExerciseRes.data) {
          const workout_exercise_id =
            workoutExerciseRes.data[0].workout_exercise_id;
          insertSets(workout_exercise_id, sets, false).then((setsRes) => {
            if (setsRes.data) {
              setSuccessExercise(1);
              setLoading(false);
            } else if (setsRes.error) {
              console.error(workoutExerciseRes.error, "ERROR Database");
              setLoading(false);
            }
          });
        } else if (workoutExerciseRes.error) {
          console.error(workoutExerciseRes.error, "ERROR Database");
          setLoading(false);
        }
      }
    );
  };

  //________________NEW FUNCTION!!!!!!!____________________
  const handleButtonSubmit = () => {
    setLoading(true);
    if (user) {
      if (isNewExercise) {
        //new Exercise + add musclegroups
        const newExercise: ExerciseTypeInsert = {
          exercise_name: name,
          creator_id: user.user_uid,
        };
        insertNewExercise(newExercise, muscleGroups).then((exeriseRes) => {
          if (exeriseRes.data) {
            const exerciseData = exeriseRes.data[0];
            if (
              alternativeOpen &&
              alternativeSets &&
              alternativeSets?.items.length > 0
            ) {
              //alternative is used
              handleAlternativeExerciseUsed(exerciseData.exercise_id);
            } else {
              //alternative is not used
              handleAlternativeExerciseNotUsed(exerciseData.exercise_id);
            }
          } else if (exeriseRes.error) {
            console.error(exeriseRes.error, "ERROR Database");
            setLoading(false);
          }
        });
      } else {
        //NOT a new Exercise
        if (
          alternativeOpen &&
          alternativeSets &&
          alternativeSets?.items.length > 0
        ) {
          //alternative is used
          handleAlternativeExerciseUsed(parseInt(name));
        } else {
          //alternative is not used
          handleAlternativeExerciseNotUsed(parseInt(name));
        }
      }
    }
  };

  async function insertNewExercise(
    newExercise: ExerciseTypeInsert,
    muscle_groups?: Array<string> | string
  ) {
    return client
      .from("exercise")
      .insert([newExercise])
      .select("*")
      .then((res) => {
        if (res.data) {
          if (muscle_groups && Array.isArray(muscle_groups)) {
            const dataArr = muscle_groups.map((group_id) => {
              return {
                muscle_group_id: group_id,
                exercise_id: res.data[0].exercise_id,
              };
            });
            return client
              .from("exercise_muscle_group")
              .insert(dataArr)
              .select("*");
          } else if (muscle_groups) {
            return client
              .from("exercise_muscle_group")
              .insert([
                {
                  muscle_group_id: muscle_groups,
                  exercise_id: res.data[0].exercise_id,
                },
              ])
              .select("*");
          } else {
            return res;
          }
        } else {
          return res;
        }
      });
  }

  async function insertWorkoutExercise(
    exercise_id: number,
    currentNotes: string,
    workout_id_curr: number,
    alternative_exercise_id?: number
  ) {
    const newItem: WorkoutExerciseTypeInsert = {
      exercise_id: exercise_id,
      workout_id: workout_id_curr,
      notes: currentNotes,
      alternative_exercise_id: alternative_exercise_id ?? null,
      order_number: state.next_exercise_index,
    };
    return await client.from("workout_exercise").insert([newItem]).select("*");
  }

  async function insertSets(
    workout_exercise_id: number,
    current_sets: TrainingSetState | undefined,
    is_alternative: boolean
  ) {
    const newSetsArray: Array<SetTypeInsert> = [];
    current_sets?.items.forEach((set_item, index) => {
      const newSet: SetTypeInsert = {
        workout_exercise_id: workout_exercise_id,
        order_number: index,
        min: parseFloat(set_item.min ?? "0"),
        max: parseFloat(set_item.max ?? "0"),
        is_alternative,
        weight: "kg",
        amount: parseFloat(set_item.weight ?? "0"),
      };
      newSetsArray.push(newSet);
    });

    return await client.from("set").insert(newSetsArray).select("*");
  }

  React.useEffect(() => {
    getExercises().then((res) => {
      if (res.data) {
        const optionArr = res.data.map((option: ExerciseType) => {
          return {
            label: option.exercise_name,
            value: option.exercise_id.toString(),
          };
        });
        setOptions(optionArr);
      } else if (res.error) {
        console.error(res.error.message);
      }
    });
  }, [client, state]);

  React.useEffect(() => {
    if (name != "") {
      setIsNewExercise(isCustomInput(name, options));
    }
  }, [isNewExercise, name]);

  React.useEffect(() => {
    if (alternativeSets?.items.length == 0) {
      setAlternativeOpen(false);
      setAlternativeSets(undefined);
      setAlternativeName("");
    }
  }, [alternativeSets]);

  React.useEffect(() => {
    getMuscleGroups().then((res) => {
      if (res.data) {
        const optionArr = res.data.map((option) => {
          return {
            label: option.muscle_group_name,
            value: option.muscle_group_id,
          };
        });
        setMuscleGroupOptions(optionArr);
      } else if (res.error) {
        setErrorMessage(res.error.message);
      }
    });
  }, [client, state]);

  if (successExercise) {
    return (
      <RedirectRoute
        to={"Workout"}
        params={{
          workout_id: state.workout_id,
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
        <CancelButton
          to="Workout"
          params={{
            workout_id: state.workout_id,
            plan_id: state.plan_id,
            plan_name: state.plan_name,
          }}
        />
        <TextFormat type={"title"}>
          {t("training.createNewExercise.addNewExercise") ?? "Add New Exercise"}
        </TextFormat>
        <sc.StyledForm onValidationChange={setValid}>
          <FormSectionContainer numberSection={1} badgeColor={"lila"}>
            {options.length > 0 && (
              <DropDown
                required
                withCustomInput
                label={labelSelectExercise}
                options={options}
                value={name}
                onChange={setName}
                labelId={"label-exercise-name"}
                name={"label-exercise-name"}
              />
            )}
          </FormSectionContainer>
          {isNewExercise && muscleGroupOptions.length > 0 && (
            <FormSectionContainer numberSection={2} badgeColor={"lila"}>
              <MultipleValueCheckBox
                onChange={setMuscleGroups}
                value={muscleGroups}
                label={labelMuscleGroups}
                options={muscleGroupOptions}
                labelId={"label-muscle-groups-exercise"}
                name={"label-muscle-groups-exercise"}
              />
            </FormSectionContainer>
          )}
          <FormSectionContainer
            numberSection={isNewExercise ? 3 : 2}
            badgeColor={"lila"}
          >
            <TextArea
              value={notes}
              onChange={setNotes}
              label={labelNotes}
              labelId={"label-notes-exercise"}
              name={"label-notes-exercise"}
            />
          </FormSectionContainer>
          <FormSectionContainer
            numberSection={isNewExercise ? 4 : 3}
            badgeColor={"lila"}
          >
            <TrainingSet
              weight="kg"
              value={sets}
              disableRemoveFirstItem
              onChange={setSets}
            />
          </FormSectionContainer>
          <FormSectionContainer
            numberSection={isNewExercise ? 5 : 4}
            badgeColor={"lila"}
          >
            {alternativeOpen && (
              <>
                <TextFormat type="subheading1Regular">
                  {labelAlternativeExercise}
                </TextFormat>
                {options.length > 0 && (
                  <DropDown
                    withCustomInput
                    label={labelAlternativeExerciseName}
                    options={options}
                    value={alternativeName}
                    onChange={setAlternativeName}
                    labelId={"label-alternative-exercise-name"}
                    name={"label-alternative-exercise-name"}
                  />
                )}
                <TrainingSet
                  weight="kg"
                  value={alternativeSets}
                  onChange={setAlternativeSets}
                />
              </>
            )}
            {!alternativeOpen && (
              <>
                <sc.StyledTextFormat type="body1Light">
                  {infoTextAlternative}
                </sc.StyledTextFormat>
                <PrimaryButton
                  type={"secondary"}
                  text={buttonLabelAlternative}
                  size={"md"}
                  theme={"lila"}
                  onClick={() => setAlternativeOpen(true)}
                />
              </>
            )}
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
              text={labelSaveNewExercise}
              size={"md"}
              theme={"lila"}
              onClick={handleButtonSubmit}
            />
          </sc.ButtonContainer>
        </sc.StyledForm>
      </sc.StyledDiv>
    );
  }
};
