import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import * as React from "react";
import { FunctionComponent } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import {
  LogType,
  LogWorkoutTrackingViewType,
  SetsOfExerciseViewType,
} from "../../../database/DataTypes";
import { ExerciseRouteParams } from "../../../router/RootStackParamList";
import { RouterContext } from "../../../router/RouteContainer";
import { Colors } from "../../../util/Colors";
import { groupBy } from "../../../util/Helpers";
import { ActionMenuItem } from "../../base/actionButton/ActionButton";
import { BreadcrumbItemProps } from "../../base/breadcrumbs/Breadcrumbs";
import {
  CardProgress,
  CardProgressItem,
} from "../../base/cardProgress/CardProgress";
import { ExerciseLog } from "../../base/exerciseLog/ExerciseLog";
import { Tabset } from "../../base/tabset/Tabset";
import { TextFormat } from "../../base/textFormat/TextFormat";
import { TrainingUnitOverview } from "../../layout/trainingUnitOverview/TrainingUnitOverview";
import { EditExercise } from "./EditExercise";
import * as sc from "./Exercise.sc";
import { ExerciseSet } from "./ExerciseSet";

export const Exercise: FunctionComponent = () => {
  /*@ts-ignore*/
  const {
    sets,
    exercise,
    workout_exercise_id,
    workoutTrackingId,
    ...params
  }: ExerciseRouteParams = useRouterState();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const [currentSets, setSets] = React.useState<
    Array<SetsOfExerciseViewType> | undefined
  >(sets);
  const filteredSets = currentSets?.filter((set) => !set.is_alternative);
  const alternativeSets = currentSets?.filter((set) => set.is_alternative);
  const [alternativeExerciseName, setAlternativeExerciseName] =
    React.useState<string>();
  const [logs, setLogs] = React.useState<Array<LogType>>();
  const [lastLogEntries, setLastLogEntries] =
    React.useState<Array<LogWorkoutTrackingViewType>>();
  const [groupedLogEntries, setGroupedLogEntries] =
    React.useState<Map<string, Array<LogWorkoutTrackingViewType>>>();
  const [groupedCardProgressEntries, setGroupedCardProgressEntries] =
    React.useState<Array<CardProgressItem | undefined>>();
  const [editMode, setEditMode] = React.useState<boolean>(false);
  const client = useClient();
  const tabNameOverview = t("training.exercise.tabNameOverview") ?? "Overview";
  const tabNameProgress = t("training.exercise.tabNameProgress") ?? "Progress";
  const tabs = [{ name: tabNameOverview }, { name: tabNameProgress }];
  const [activeTab, setActiveTab] = React.useState<number>(0);
  const [muscleGroups, setMuscleGroups] = React.useState<Array<string>>();
  const [currentExercise, setCurrentExercise] = React.useState(exercise);

  React.useEffect(() => {
    setCurrentExercise(currentExercise);
  }, [exercise]);

  React.useEffect(() => {
    setSets(sets);
  }, [sets]);

  const handleEditSave = () => {
    setEditMode(false);
    refreshExerciseData();
    //TODO: refreshSets!
  };

  function refreshExerciseData() {
    client
      .from("exercises_of_workout")
      .select("*")
      .eq("workout_exercise_id", workout_exercise_id)
      .then((res) => {
        if (res.data) {
          const refreshedData = res.data[0];
          setCurrentExercise(refreshedData);
        }
      });
    client
      .from("sets_of_exercise")
      .select("*")
      .eq("workout_exercise_id", workout_exercise_id)
      .order("order_number")
      .then((res) => {
        if (res.data) {
          setSets(res.data);
        }
      });
  }

  const actionMenu: ActionMenuItem = {
    label: "Edit",
    actionIcon: "editPenGrey",
    onClick: () => setEditMode(true),
  };

  React.useEffect(() => {
    if (currentExercise?.exercise_id) {
      getExerciseMuscleGroup(currentExercise.exercise_id).then((res) => {
        if (res.data) {
          const muscleGroupArray: string[] = [];
          res.data.map((item) => {
            muscleGroupArray.push(item.muscle_group_id);
          });
          setMuscleGroups(muscleGroupArray);
        }
      });
    }
  }, [currentExercise]);

  React.useEffect(() => {
    if (groupedLogEntries && [...groupedLogEntries.keys()].length > 0) {
      const newItems = [...groupedLogEntries?.keys()].map((key) => {
        const currentEntries = groupedLogEntries?.get(key);
        const entrySetIds = currentEntries?.map((entry) => entry.set_id);
        if (currentEntries != undefined) {
          const cardProgressItem: CardProgressItem = {
            date: currentEntries[0].end_time ?? "",
            setIds: currentSets
              ?.map((set) => set.set_id)
              .filter((element) => entrySetIds?.includes(element)),
            entries: groupedLogEntries.get(key) ?? [],
          };
          return cardProgressItem;
        }
      });
      setGroupedCardProgressEntries(newItems);
    } else {
      setGroupedCardProgressEntries([]);
    }
  }, [groupedLogEntries, currentSets]);

  React.useEffect(() => {
    refreshLogs(workoutTrackingId);
  }, [workoutTrackingId]);

  React.useEffect(() => {
    //refreshLogs(workoutTrackingId);
    fetchLastWorkoutTrackings(params.workout_id).then((res) => {
      if (res.data) {
        const setIds = currentSets?.map((set) => set.set_id);
        const logArray = res.data as Array<LogWorkoutTrackingViewType>;
        const resultArray: Array<LogWorkoutTrackingViewType> = [];
        const groupedEntries = groupBy(logArray, "workout_tracking_id");
        const keys = Object.keys(groupedEntries);
        const newGroupedMap = new Map<
          string,
          Array<LogWorkoutTrackingViewType>
        >();
        let lastEntryIndex = keys.length - 1;
        keys.forEach((keyValue, index) => {
          const entry = groupedEntries[keys[lastEntryIndex - index]];
          const containsSet = entry.filter((item: LogWorkoutTrackingViewType) =>
            setIds?.includes(item.set_id)
          );
          if (containsSet.length > 0 && !newGroupedMap.get("first")) {
            newGroupedMap.set("first", entry);
            entry.forEach((item: LogWorkoutTrackingViewType) =>
              resultArray.push(item)
            );
            lastEntryIndex = keys.length - index - 1;
          } else if (containsSet.length > 0 && !newGroupedMap.get("second")) {
            newGroupedMap.set("second", entry);
            entry.forEach((item: LogWorkoutTrackingViewType) =>
              resultArray.push(item)
            );
            return;
          }
        });
        setGroupedLogEntries(newGroupedMap);
        setLastLogEntries(resultArray);
      }
    });
  }, [params.workout_id, workoutTrackingId]);

  React.useEffect(() => {
    client
      .from("workout_exercise_alternative_exercise")
      .select("exercise_name")
      .eq("workout_exercise_id", workout_exercise_id)
      .then((res) => {
        if (res.data && res.data.length > 0) {
          setAlternativeExerciseName(res.data[0].exercise_name);
        }
      });
  }, [workout_exercise_id]);

  async function fetchLogs(workout_tracking_id: number) {
    return client
      .from("log")
      .select("*")
      .eq("workout_tracking_id", workout_tracking_id);
  }

  async function getExerciseMuscleGroup(exercise_id: number) {
    return client
      .from("exercise_muscle_group")
      .select("*")
      .eq("exercise_id", exercise_id);
  }

  async function fetchLastWorkoutTrackings(workout_id: number) {
    return client
      .from("log_workout_tracking")
      .select("*")
      .eq("workout_id", workout_id)
      .not("end_time", "is", "null")
      .order("end_time", { ascending: false });
  }

  const refreshLogs = (workout_tracking_id: number | undefined) => {
    if (workout_tracking_id) {
      fetchLogs(workout_tracking_id).then((res) => {
        if (res.data) {
          setLogs(res.data);
        } else if (res.error) {
          console.error(res.error);
        }
      });
    }
  };

  const breadCrumbs: Array<BreadcrumbItemProps> = [
    {
      label: "Plans",
      link: {
        linkTo: "Training",
      },
    },
    {
      label: params.plan_name ?? "",
      link: {
        linkTo: "Plan",
        params: { plan_id: params.plan_id },
      },
    },
    {
      label: params.workout_name ?? "",
      link: {
        linkTo: "Workout",
        params: {
          workout_id: params.workout_id,
          plan_id: params.plan_id,
          plan_name: params.plan_name,
        },
      },
    },
    {
      label: currentExercise?.exercise_name ?? "",
    },
  ];

  const bodyContentTab0 = (
    <>
      {workoutTrackingId && (
        <>
          <sc.Container>
            {filteredSets?.map((set, index) => {
              return (
                <ExerciseLog
                  refreshFunction={() => refreshLogs(workoutTrackingId)}
                  workoutTrackingId={workoutTrackingId}
                  log={logs?.find((test) => test.set_id == set.set_id)}
                  weight={set.weight ?? ""}
                  set={set}
                  lastLogs={lastLogEntries?.filter(
                    (entry) => entry.set_id == set.set_id
                  )}
                />
              );
            })}
          </sc.Container>
          {alternativeSets && alternativeSets?.length > 0 && (
            <>
              <sc.StyledSubheadingContainer>
                <TextFormat
                  type={"subheading1Light"}
                  customColor={Colors.Lila500}
                >
                  {alternativeExerciseName}
                </TextFormat>
                <Badge
                  text={
                    t("training.createNewExercise.labelAlternativeExercise") ??
                    "Alternative exercise"
                  }
                  type={"yellow"}
                />
              </sc.StyledSubheadingContainer>
              <sc.Container>
                {alternativeSets.map((set, index) => {
                  return (
                    <ExerciseLog
                      refreshFunction={() => refreshLogs(workoutTrackingId)}
                      workoutTrackingId={workoutTrackingId}
                      log={logs?.find((test) => test.set_id == set.set_id)}
                      weight={set.weight ?? ""}
                      set={set}
                      lastLogs={lastLogEntries?.filter(
                        (entry) => entry.set_id == set.set_id
                      )}
                    />
                  );
                })}
              </sc.Container>
            </>
          )}
        </>
      )}
      {!workoutTrackingId && (
        <>
          <sc.Container>
            {filteredSets?.map((set, index) => {
              return <ExerciseSet set={set} index={index} keyName={"set"} />;
            })}
          </sc.Container>
          {alternativeSets && alternativeSets?.length > 0 && (
            <>
              <sc.StyledSubheadingContainer>
                <TextFormat
                  type={"subheading1Light"}
                  customColor={Colors.Lila500}
                >
                  {alternativeExerciseName}
                </TextFormat>
                <Badge
                  text={
                    t("training.createNewExercise.labelAlternativeExercise") ??
                    "Alternative exercise"
                  }
                  type={"yellow"}
                ></Badge>
              </sc.StyledSubheadingContainer>
              <sc.Container>
                {alternativeSets.map((set, index) => {
                  return (
                    <ExerciseSet
                      set={set}
                      index={index}
                      keyName={"alternative"}
                    />
                  );
                })}
              </sc.Container>
            </>
          )}
        </>
      )}
    </>
  );

  const bodyContentTab1 = (
    <sc.StyledExerciseProgressesContainer>
      {groupedCardProgressEntries && (
        <CardProgress logEntries={groupedCardProgressEntries} />
      )}
      {(!groupedLogEntries || [...groupedLogEntries.keys()].length == 0) && (
        <TextFormat>
          {t("training.exercise.infoMessageNoLogs") ??
            "Seems like you don't have any logs of this exercise... Start your workout now by going back to the Workout Overview and click on 'Start Workout'. Then head back to your Exercise and track your progress!"}
        </TextFormat>
      )}
    </sc.StyledExerciseProgressesContainer>
  );

  return (
    <>
      {currentExercise && !editMode && (
        <TrainingUnitOverview
          setEditMode={setEditMode}
          type={"Exercise"}
          breadCrumbs={breadCrumbs}
          editMode={!workoutTrackingId && editMode}
          unitName={currentExercise.exercise_name ?? ""}
          unitNotes={
            currentExercise.notes != null ? currentExercise.notes : undefined
          }
          actionMenu={!workoutTrackingId ? [actionMenu] : []}
          onEditModeSave={!workoutTrackingId ? handleEditSave : undefined}
          bodyTitle={
            workoutTrackingId
              ? t("training.exercise.titleTrackYourExercise") ??
                "Track your Exercise"
              : activeTab === 0
              ? t("training.exercise.yourSets") ?? "Your sets"
              : t("training.exercise.titleYourProgress") ?? "Your Progress"
          }
          bodyContent={activeTab === 0 ? bodyContentTab0 : bodyContentTab1}
          individualComponent={
            !workoutTrackingId ? (
              <Tabset
                tabs={tabs}
                active={activeTab}
                setActiveTab={setActiveTab}
                color={Colors.Lila500}
              />
            ) : (
              <></>
            )
          }
        />
      )}
      {currentExercise && editMode && (
        <EditExercise
          setEditMode={setEditMode}
          onEditModeSave={!workoutTrackingId ? handleEditSave : undefined}
          breadCrumbs={breadCrumbs}
          workoutExerciseId={workout_exercise_id}
          exerciseId={currentExercise.exercise_id}
          initialValues={{
            name: currentExercise.exercise_name ?? "",
            notes: currentExercise.notes ?? "",
            muscleGroups: muscleGroups,
            creatorId: currentExercise.creator_id,
            sets: {
              items: filteredSets
                ? filteredSets?.map((item, index) => {
                    return {
                      id: item.set_id ?? index,
                      weight: item.amount?.toString() ?? "",
                      min: item.min?.toString() ?? "",
                      max: item.max?.toString() ?? "",
                      order_number: index,
                    };
                  })
                : [],
            },
            alternativeSets: {
              items: alternativeSets
                ? alternativeSets?.map((item, index) => {
                    return {
                      id: item.set_id ?? index,
                      weight: item.amount?.toString() ?? "",
                      min: item.min?.toString() ?? "",
                      max: item.max?.toString() ?? "",
                      order_number: index,
                    };
                  })
                : [],
            },
            alternativeName: alternativeExerciseName,
          }}
        />
      )}
    </>
  );
};
