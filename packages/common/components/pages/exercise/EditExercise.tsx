import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { MultipleValueCheckBox } from "@monorepo/common/components/base/form/multipleValueCheckBox/MultipleValueCheckBox";
import { TextArea } from "@monorepo/common/components/base/form/textArea/TextArea";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import {
  TrainingSet,
  TrainingSetItem,
  TrainingSetState,
} from "@monorepo/common/components/base/trainingSet/TrainingSet";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import {
  ExerciseType,
  SetTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { CreateNewExerciseRouteParams } from "@monorepo/common/router/RootStackParamList";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { BreadcrumbItemProps } from "../../base/breadcrumbs/Breadcrumbs";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { IconButton } from "../../base/iconButton/IconButton";
import * as sc from "./EditExercise.sc";

const isCustomInput = (userInput: string, options: Array<OptionType>) => {
  return options.find(
    (option) => option.label == userInput || option.value == userInput
  )
    ? false
    : true;
};

type EditExerciseProps = {
  breadCrumbs: BreadcrumbItemProps[];
  setEditMode?: React.Dispatch<React.SetStateAction<boolean>>;
  onEditModeSave?: () => void;
  workoutExerciseId: number;
  exerciseId: number | null;
  initialValues?: {
    name?: string;
    notes?: string;
    muscleGroups?: Array<string>;
    sets?: TrainingSetState;
    alternativeSets?: TrainingSetState;
    alternativeName?: string;
    creatorId?: string | null;
  };
};

export const EditExercise: React.FunctionComponent<EditExerciseProps> = ({
  onEditModeSave,
  initialValues,
  workoutExerciseId,
  exerciseId,
  setEditMode,
}: EditExerciseProps) => {
  const { user } = React.useContext(RouterContext);
  /*@ts-ignore*/
  const state: CreateNewExerciseRouteParams = useRouterState();
  const { t } = useTranslation();
  const client = useClient();
  const [name, setName] = React.useState<string>(initialValues?.name ?? "");
  const [notes, setNotes] = React.useState<string>(initialValues?.notes ?? "");
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const [muscleGroups, setMuscleGroups] = React.useState<
    Array<string> | string
  >(initialValues?.muscleGroups ?? []);
  const [options, setOptions] = React.useState<Array<OptionType>>([]);
  const [muscleGroupOptions, setMuscleGroupOptions] = React.useState<
    Array<OptionType>
  >([]);
  const [valid, setValid] = React.useState<boolean>();
  const [isNewExercise, setIsNewExercise] = React.useState<boolean>(false);
  const [sets, setSets] = React.useState<TrainingSetState>(
    initialValues?.sets ?? { items: [] }
  );

  //alternative Exercise
  const [alternativeOpen, setAlternativeOpen] = React.useState<boolean>(
    initialValues?.alternativeSets &&
      initialValues?.alternativeSets?.items.length > 0
      ? true
      : false
  );
  const [alternativeName, setAlternativeName] = React.useState<string>(
    initialValues?.alternativeName ?? ""
  );
  const [alternativeSets, setAlternativeSets] = React.useState<
    TrainingSetState | undefined
  >(initialValues?.alternativeSets ?? { items: [] });

  async function getExercises() {
    return await client.from("exercise_options").select("*");
  }

  async function getMuscleGroups() {
    return await client.from("muscle_group").select("*");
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
  }, [isNewExercise, name, options]);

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

  const insertNewExercise = (
    exerciseName: string,
    creatorId: string | undefined
  ) => {
    const newInsertion = {
      exercise_name: exerciseName,
      creator_id: creatorId,
    };
    client
      .from("exercise")
      .insert([newInsertion])
      .select("*")
      .then((res) => {
        console.warn(res, "insert exercise test");
        if (res.data) {
          const insertedData = res.data[0];
          if (muscleGroups.length > 0) {
            insertMuscleGroups(muscleGroups, insertedData.exercise_id);
          }
          client
            .from("workout_exercise")
            .update({ exercise_id: insertedData.exercise_id })
            .eq("workout_exercise_id", workoutExerciseId)
            .then((workoutExerciseRes) => {
              console.warn(
                workoutExerciseRes,
                "workout_exercise insertion test"
              );
              onEditModeSave && onEditModeSave();
            });
        }
      });
  };

  const insertMuscleGroups = (
    newMuscleGroups: string | string[],
    currentExerciseId: number | null
  ) => {
    if (typeof newMuscleGroups == "string") {
      const newInsertion = {
        muscle_group_id: newMuscleGroups,
        exercise_id: currentExerciseId,
      };
      client
        .from("exercise_muscle_group")
        .insert([newInsertion])
        .then((res) => {
          console.warn(res);
          onEditModeSave && onEditModeSave();
        });
    } else {
      newMuscleGroups.forEach((groupId) => {
        const newInsertion = {
          muscle_group_id: groupId,
          exercise_id: currentExerciseId,
        };
        client
          .from("exercise_muscle_group")
          .insert([newInsertion])
          .then((res) => {
            console.warn(res);
            onEditModeSave && onEditModeSave();
          });
      });
    }
  };

  async function insertSets(
    workout_exercise_id: number,
    current_sets: Array<TrainingSetItem> | undefined,
    is_alternative: boolean
  ) {
    const newSetsArray: Array<SetTypeInsert> = [];
    current_sets?.forEach((set_item, index) => {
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

  const compareSetsAndUpdate = (
    newSets: Array<TrainingSetItem>,
    oldSets: Array<TrainingSetItem> | undefined,
    isAlternative: boolean
  ) => {
    if (!oldSets) {
      //alle sets einfügen
      insertSets(workoutExerciseId, newSets, false);
    } else {
      if (newSets.length >= oldSets.length) {
        newSets.forEach((set) => {
          const oldSet = oldSets.find(
            (oldSetItem) => oldSetItem.order_number == set.order_number
          );
          if (oldSet != set) {
            const updateSet = {
              min: parseFloat(set.min ?? "0"),
              max: parseFloat(set.max ?? "0"),
              amount: parseFloat(set.weight ?? "0"),
            };
            if (oldSet) {
              client
                .from("set")
                .update(updateSet)
                .eq("set_id", oldSet.id)
                .then((res) => {
                  console.warn(res, "database response comparison");
                  onEditModeSave && onEditModeSave();
                });
            } else {
              const newSet: SetTypeInsert = {
                workout_exercise_id: workoutExerciseId,
                order_number: set.order_number,
                min: parseFloat(set.min ?? "0"),
                max: parseFloat(set.max ?? "0"),
                is_alternative: isAlternative,
                weight: "kg",
                amount: parseFloat(set.weight ?? "0"),
              };
              client
                .from("set")
                .insert([newSet])
                .select("*")
                .then((res) => {
                  onEditModeSave && onEditModeSave();
                });
            }
          }
        });
      } else if (newSets.length < oldSets.length) {
        oldSets.forEach((oldSet, index) => {
          const newSet = newSets[index];
          if (newSet) {
            const updateSet = {
              min: parseFloat(newSet.min ?? "0"),
              max: parseFloat(newSet.max ?? "0"),
              amount: parseFloat(newSet.weight ?? "0"),
              order_number: index,
            };
            client
              .from("set")
              .update(updateSet)
              .eq("set_id", oldSet.id)
              .then((res) => {
                console.error(res, "database response update");
                onEditModeSave && onEditModeSave();
              });
          } else {
            client
              .from("set")
              .delete()
              .eq("set_id", oldSet.id)
              .then((res) => {
                console.error(res, "database response delete");
                onEditModeSave && onEditModeSave();
              });
          }
        });
      }
    }
  };

  const handleButtonSubmit = () => {
    /*exercise
exercise_muscle_group
workout_exercise - notes - alternative exercise
set für exercise und für alternative exercise*/
    if (
      muscleGroups != initialValues?.muscleGroups ||
      name != initialValues?.name
    ) {
      if (initialValues?.creatorId != user?.user_uid) {
        //if exercise is made by another creator
        if (isCustomInput(name, options)) {
          insertNewExercise(name, user?.user_uid);
        } else {
          client
            .from("workout_exercise")
            .update({ exercise_id: parseInt(name) })
            .eq("workout_exercise_id", workoutExerciseId)
            .then((res) => {
              console.warn(res, "workout_exercise update");
              onEditModeSave && onEditModeSave();
            });
        }
      } else {
        if (name != initialValues?.name) {
          if (
            initialValues?.name &&
            isCustomInput(initialValues?.name, options) &&
            isNewExercise
          ) {
            //war vorher custom exercise und ist es immer noch

            client
              .from("exercise")
              .update({ exercise_name: name })
              .eq("exercise_id", exerciseId)
              .then((res) => {
                console.warn(res);
                onEditModeSave && onEditModeSave();
              });
            if (muscleGroups != initialValues?.muscleGroups) {
              client
                .from("exercise_muscle_group")
                .delete()
                .eq("exercise_id", exerciseId)
                .then((res) => {
                  if (!res.error && muscleGroups.length > 0) {
                    insertMuscleGroups(muscleGroups, exerciseId);
                  }
                  console.warn(res);
                });
            }
          } else if (
            initialValues?.name &&
            !isCustomInput(initialValues?.name, options) &&
            isNewExercise
          ) {
            //war vorher keine custom exercise und jetzt schon --> musclegroups hinzufügen
            insertNewExercise(name, user?.user_uid);
          } else if (
            initialValues?.name &&
            isCustomInput(initialValues?.name, options) &&
            !isNewExercise
          ) {
            //war vorher custom exercise und jetzt nicht mehr
            client
              .from("workout_exercise")
              .update({ exercise_id: parseInt(name) })
              .eq("workout_exercise_id", workoutExerciseId)
              .then((res) => {
                console.warn(res, "workout_exercise update");
                onEditModeSave && onEditModeSave();
              });
          } else {
            //war nie custom und ist jetzt auch keine
            client
              .from("workout_exercise")
              .update({ exercise_id: parseInt(name) })
              .eq("workout_exercise_id", workoutExerciseId)
              .then((res) => {
                console.warn(res, "workout_exercise update");
                onEditModeSave && onEditModeSave();
              });
          }
        } else {
          //new muscle groups but name is the same
          client
            .from("exercise_muscle_group")
            .delete()
            .eq("exercise_id", exerciseId)
            .then((res) => {
              if (!res.error && muscleGroups.length > 0) {
                insertMuscleGroups(muscleGroups, exerciseId);
                onEditModeSave && onEditModeSave();
              }
            });
        }
      }
    }
    if (sets != initialValues?.sets) {
      compareSetsAndUpdate(sets.items, initialValues?.sets?.items, false);
      //TODO: delete all sets with workout_exercise_id and insert new ones
    }

    if (notes != initialValues?.notes) {
      client
        .from("workout_exercise")
        .update({
          notes: notes,
        })
        .eq("workout_exercise_id", workoutExerciseId)
        .then((insertRes) => {
          console.warn("database", insertRes);
          onEditModeSave && onEditModeSave();
        });
    }
    if (alternativeName && alternativeName != initialValues?.alternativeName) {
      if (isCustomInput(alternativeName, options)) {
        const newInsertion = {
          exercise_name: name,
          creator_id: user?.user_uid,
        };
        client
          .from("exercise")
          .insert([newInsertion])
          .select("*")
          .then((res) => {
            if (res.data) {
              const newInsertionData = res.data[0];
              client
                .from("workout_exercise")
                .update({
                  alternative_exercise_id: newInsertionData.exercise_id,
                })
                .eq("workout_exercise_id", workoutExerciseId)
                .then((insertRes) => {
                  console.warn("database", insertRes);
                  onEditModeSave && onEditModeSave();
                });
            }
          });
      } else {
        client
          .from("workout_exercise")
          .update({
            alternative_exercise_id: parseInt(alternativeName),
          })
          .eq("workout_exercise_id", workoutExerciseId)
          .then((insertRes) => {
            console.warn("database", insertRes);
            onEditModeSave && onEditModeSave();
          });
      }
    }
    if (alternativeSets != initialValues?.alternativeSets) {
      if (
        alternativeName &&
        alternativeSets?.items &&
        alternativeSets?.items.length > 0
      ) {
        compareSetsAndUpdate(
          alternativeSets.items,
          initialValues?.alternativeSets?.items,
          true
        );
      }
    }
    onEditModeSave && onEditModeSave();
  };

  return (
    <sc.StyledForm onValidationChange={setValid}>
      <sc.StyledRoot>
        <CancelButton onClickAction={() => setEditMode && setEditMode(false)} />
        <sc.StyledHeadingContainer>
          <sc.StyledHeadingTextContainer>
            <sc.StyledRowContainer>
              <TextFormat type="title" marginBlock={40}>
                {t("training.editExercise.titleEditExercise") ??
                  "Edit Exercise"}
              </TextFormat>
              <IconButton
                icon={"checkWhite"}
                size={"base"}
                type={"primary"}
                bgColor={"Lila300"}
                onClick={handleButtonSubmit}
              />
            </sc.StyledRowContainer>
            {options.length > 0 && (
              <DropDown
                required
                withCustomInput
                label={
                  t("training.editExercise.exerciseName") ?? "Exercise name"
                }
                options={options}
                value={name}
                onChange={setName}
                labelId={"label-exercise-name"}
                name={"label-exercise-name"}
              />
            )}
            <TextArea
              value={notes}
              onChange={setNotes}
              label={t("training.createNewExercise.labelNotes") ?? "Notes"}
              labelId={"label-notes-exercise"}
              name={"label-notes-exercise"}
            />
            {isNewExercise && muscleGroupOptions.length > 0 && (
              <MultipleValueCheckBox
                onChange={setMuscleGroups}
                value={muscleGroups}
                label={
                  t("training.createNewExercise.labelMuscleGroups") ??
                  "Muscle Groups"
                }
                options={muscleGroupOptions}
                labelId={"label-muscle-groups-exercise"}
                name={"label-muscle-groups-exercise"}
              />
            )}
          </sc.StyledHeadingTextContainer>
        </sc.StyledHeadingContainer>
        <sc.StyledHeadingContainer>
          <TextFormat type="subheading1Regular" customColor={Colors.Lila500}>
            {t("training.exercise.yourSets") ?? "Your Sets"}
          </TextFormat>
        </sc.StyledHeadingContainer>
        <TrainingSet
          weight="kg"
          value={sets}
          disableRemoveFirstItem
          onChange={setSets}
        />
        {alternativeOpen && (
          <>
            <TextFormat type="subheading1Regular">
              {t("training.createNewExercise.labelAlternativeExercise") ??
                "Alternative Exercise"}
            </TextFormat>
            {options.length > 0 && (
              <DropDown
                withCustomInput
                label={
                  t("training.createNewExercise.labelAlternativeName") ??
                  "Alternative Exercise name"
                }
                options={options}
                value={alternativeName ?? ""}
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
          <sc.ButtonContainer>
            <sc.StyledTextFormat type="body1Light" marginBlock={30}>
              {t("training.createNewExercise.infoTextAlternative") ??
                "Your favourite machine or tool to execute your exercise is often busy? Click here to add an alternative to record your training..."}
            </sc.StyledTextFormat>
            <PrimaryButton
              type={"secondary"}
              text={
                t("training.createNewExercise.buttonLabelAlternative") ??
                "Add alternative exercise"
              }
              size={"md"}
              theme={"lila"}
              onClick={() => setAlternativeOpen(true)}
            />
          </sc.ButtonContainer>
        )}
        {errorMessage && (
          <TextFormat customColor={Colors.WarningRed}>
            {errorMessage}
          </TextFormat>
        )}
      </sc.StyledRoot>
    </sc.StyledForm>
  );
};
