import { useClient } from "react-supabase";
import { ExercisesOfWorkoutViewType, ExerciseType, ExerciseTypeInsert, SetType, SetTypeInsert, TrainingTypeInsert, TrainingUserypeInsert, WorkoutExerciseType, WorkoutExerciseTypeInsert, WorkoutType, WorkoutTypeInsert } from "../../database/DataTypes";
import { groupBy } from "../Helpers";
import { UpdateDataItem } from "../Types";

type WorkoutData = {
    exercises?: Array<ExerciseTypeInsert>;
    workout_exercises?: Array<WorkoutExerciseTypeInsert>
    oldWorkout_id: string;
} & WorkoutType

type WorkoutExerciseMapping = {
    old_workout_exercise_id: number;
    new_workout_exercise_id: number;
}


export const useTrainingDatabase = () => {
    const client = useClient();

    const deepCopyTraining = async (training_id: number, user_uid: string) => {
       const {data,error} = await client.from("training").select("*").eq("training_id", training_id);
       if(data) {
        const newTrainingInsertData: TrainingTypeInsert = {
            training_name: data[0].training_name,
            training_type_id: data[0].training_type_id,
            creator_id: data[0].creator_id,
        }
        const {data: trainingInsert,error: trainingInsertError} = await client.from("training").insert([newTrainingInsertData]).select("*");
        if(trainingInsert) {
            const newTrainingId = trainingInsert[0].training_id;
            const newTrainingsData: TrainingUserypeInsert = {
                training_id: newTrainingId,
                user_id: user_uid
            };
            const {data: trainingUserInsert, error: trainingUserInsertError} = await client.from("training_user").insert([newTrainingsData]).select("*");
            if(trainingUserInsert) {
                const {data: oldWorkoutData, error: errorOldWorkoutData} = await client.from("workout").select("*").eq("training_id", training_id); 
                if(oldWorkoutData) {
                    //@ts-ignore
                    let newWorkoutData: Array<WorkoutData> = oldWorkoutData.map((item) => { 
                        return {
                            is_restday: item.is_restday,
                            training_id: newTrainingId,
                            workout_color: item.workout_color,
                            workout_index: item.workout_index,
                            workout_name: item.workout_name,
                            workout_notes: item.workout_notes,
                            oldWorkout_id: item.workout_id
                        }
                    });
                    const workoutIds = oldWorkoutData.map((item) => item.workout_id).join(",");
                    const {data: exerciseData,error: errorExerciseData} = await client.from("workout_exercise").select("*").filter("workout_id", "in", `(${workoutIds})`)
                    if(exerciseData) {
                        const grouped = groupBy(exerciseData, "workout_id");
                        const workoutExercisesForWorkout: Array<WorkoutData> = []
                        Object.keys(grouped).forEach((item) => {
                            
                            const currentWorkoutData = newWorkoutData.find((workout) => workout.oldWorkout_id.toString() == item);
                            if(currentWorkoutData) {
                                workoutExercisesForWorkout.push({...currentWorkoutData, workout_exercises: grouped[item]});
                            }
                        })
                        const workoutDataInsert = newWorkoutData.map((workoutData) => {
                            return {
                                is_restday: workoutData.is_restday,
                                training_id: newTrainingId,
                                workout_color: workoutData.workout_color,
                                workout_index: workoutData.workout_index,
                                workout_name: workoutData.workout_name,
                                workout_notes: workoutData.workout_notes,
                            }
                        })
                        const workoutRes = await client.from("workout").insert(workoutDataInsert).select("*");
                        if(workoutRes.data) {
                            const insertWorkoutExercises: Array<WorkoutExerciseTypeInsert> = [];
                            let workoutExerciseIds: Array<number> = [];
                            workoutRes.data.forEach((workoutItem: WorkoutType) => {
                                const otherWorkout = workoutExercisesForWorkout.find((oldWorkoutItem) => 
                                    oldWorkoutItem.is_restday == workoutItem.is_restday 
                                    && oldWorkoutItem.training_id == workoutItem.training_id
                                    &&  oldWorkoutItem.workout_color == workoutItem.workout_color 
                                    && oldWorkoutItem.workout_index == workoutItem.workout_index
                                    && oldWorkoutItem.workout_notes == workoutItem.workout_notes
                                    && oldWorkoutItem.workout_name == workoutItem.workout_name );
                                if(otherWorkout) {
                                    otherWorkout.workout_exercises?.forEach((workoutExercise) => {
                                        const newWorkoutExercise: WorkoutExerciseTypeInsert = {
                                            exercise_id: workoutExercise.exercise_id,
                                            order_number: workoutExercise.order_number,
                                            workout_id: workoutItem.workout_id,
                                            alternative_exercise_id: workoutExercise.alternative_exercise_id,
                                            notes: workoutExercise.notes
                                        }
                                        insertWorkoutExercises.push(newWorkoutExercise);
                                        if(workoutExercise.workout_exercise_id) {
                                            workoutExerciseIds.push(workoutExercise.workout_exercise_id)
                                        } 
                                    });
                                    
                                }
                            })
                            const setsOfWorkoutExercises = await client.from("set").select("*").filter("workout_exercise_id", "in", `(${workoutExerciseIds.join(",")})`)
                            const workoutExerciseRes = await client.from("workout_exercise").insert(insertWorkoutExercises).select("*");
                            if(workoutExerciseRes.data) {
                                const workoutExerciseMapping: Array<WorkoutExerciseMapping> = []
                                workoutExerciseRes.data.forEach((workoutExercise: WorkoutExerciseType) => {
                                    const oldWorkout = exerciseData.find((item: WorkoutExerciseType) => 
                                        item.alternative_exercise_id == workoutExercise.alternative_exercise_id 
                                        && item.exercise_id == workoutExercise.exercise_id
                                        && item.notes == workoutExercise.notes 
                                        && item.order_number == workoutExercise.order_number)
                                    if(oldWorkout) {
                                        workoutExerciseMapping.push({old_workout_exercise_id: oldWorkout.workout_exercise_id, new_workout_exercise_id: workoutExercise.workout_exercise_id})
                                    }
                                })
                                const newSetsOfWorkoutExercises: Array<SetTypeInsert> = [];
                                if(setsOfWorkoutExercises.data) {
                                    setsOfWorkoutExercises.data.forEach((set: SetType) => {
                                        const mappedWorkoutExerciseId = workoutExerciseMapping.find((item) => item.old_workout_exercise_id == set.workout_exercise_id)?.new_workout_exercise_id;
                                        if(mappedWorkoutExerciseId) {
                                            newSetsOfWorkoutExercises.push({
                                                amount: set.amount,
                                                is_alternative: set.is_alternative,
                                                max: set.max,
                                                min: set.min,
                                                order_number: set.order_number,
                                                weight: set.weight,
                                                workout_exercise_id: mappedWorkoutExerciseId
                                            })
                                        }
                                    })
                                    return await client.from("set").insert(newSetsOfWorkoutExercises).select("*");
                                } else {
                                    return undefined;
                                }
                            } else {
                                return undefined;
                            }                        
                        } else if(workoutRes.error) {
                            return undefined;
                        }
                    } else if(errorExerciseData) {
                        return undefined;
                    }
                } else if(errorOldWorkoutData) {
                    return undefined;
                }
            } else if(trainingUserInsertError) {
                return undefined;
            }
        } else if(trainingInsertError) {
            return undefined;
        }
       } else if(error) {
        return undefined;
       }
    }   

    const deleteTrainingsById = async (training_ids: Array<number>, user_uid?: string) => {
        if(user_uid) {
            const response = await client
            .from("training")
            .delete()
            .in('training_id', training_ids);
            return response;
        } else {
            return;
        }
    }

    const updateTrainings = async (updateData: Array<UpdateDataItem>) => { 
        if(updateData.length > 0) {
            for (const updateItem of updateData) {
                await client
                  .from("training")
                  .update(updateItem.updateObject)
                  .eq("training_id", updateItem.id);
              }
        } else {
            return;
        }
    }

    const deepCopyWorkout = async (workouts: Array<WorkoutType>) => {
        if(workouts.length > 0) {
            const workoutIds = workouts.map((item) => item.workout_id).join(",");
            const {data: exerciseData,error: errorExerciseData} = await client.from("workout_exercise").select("*").filter("workout_id", "in", `(${workoutIds})`)
            if(exerciseData) {
                const grouped = groupBy(exerciseData, "workout_id");
                const workoutExercisesForWorkout: Array<WorkoutData> = []
                Object.keys(grouped).forEach((item) => {
                    
                    const currentWorkoutData = workouts.find((workout) => workout.workout_id.toString() == item);
                    if(currentWorkoutData) {
                        workoutExercisesForWorkout.push({...currentWorkoutData, oldWorkout_id: currentWorkoutData.workout_id.toString(), workout_exercises: grouped[item]});
                    }
                })
                const workoutDataInsert = workouts.map((workoutData) => {
                    return {
                        is_restday: workoutData.is_restday,
                        training_id: workoutData.training_id,
                        workout_color: workoutData.workout_color,
                        workout_index: workoutData.workout_index,
                        workout_name: workoutData.workout_name,
                        workout_notes: workoutData.workout_notes,
                    }
                })
                const workoutRes = await client.from("workout").insert(workoutDataInsert).select("*");
                if(workoutRes.data) {
                    const insertWorkoutExercises: Array<WorkoutExerciseTypeInsert> = [];
                    let workoutExerciseIds: Array<number> = [];
                    workoutRes.data.forEach((workoutItem: WorkoutType) => {
                        const otherWorkout = workoutExercisesForWorkout.find((oldWorkoutItem) => 
                            oldWorkoutItem.is_restday == workoutItem.is_restday 
                            && oldWorkoutItem.training_id == workoutItem.training_id
                            &&  oldWorkoutItem.workout_color == workoutItem.workout_color 
                            && oldWorkoutItem.workout_index == workoutItem.workout_index
                            && oldWorkoutItem.workout_notes == workoutItem.workout_notes
                            && oldWorkoutItem.workout_name == workoutItem.workout_name );
                            //find new id for newly created workout
                        if(otherWorkout) {
                            otherWorkout.workout_exercises?.forEach((workoutExercise) => {
                                const newWorkoutExercise: WorkoutExerciseTypeInsert = {
                                    exercise_id: workoutExercise.exercise_id,
                                    order_number: workoutExercise.order_number,
                                    workout_id: workoutItem.workout_id,
                                    alternative_exercise_id: workoutExercise.alternative_exercise_id,
                                    notes: workoutExercise.notes
                                }
                                insertWorkoutExercises.push(newWorkoutExercise);
                                if(workoutExercise.workout_exercise_id) {
                                    workoutExerciseIds.push(workoutExercise.workout_exercise_id)
                                } 
                            });
                            
                        }
                    })
                    const setsOfWorkoutExercises = await client.from("set").select("*").filter("workout_exercise_id", "in", `(${workoutExerciseIds.join(",")})`)
                    const workoutExerciseRes = await client.from("workout_exercise").insert(insertWorkoutExercises).select("*");
                    if(workoutExerciseRes.data) {
                        const workoutExerciseMapping: Array<WorkoutExerciseMapping> = []
                        workoutExerciseRes.data.forEach((workoutExercise: WorkoutExerciseType) => {
                            const oldWorkout = exerciseData.find((item: WorkoutExerciseType) => 
                                item.alternative_exercise_id == workoutExercise.alternative_exercise_id 
                                && item.exercise_id == workoutExercise.exercise_id
                                && item.notes == workoutExercise.notes 
                                && item.order_number == workoutExercise.order_number)
                            if(oldWorkout) {
                                workoutExerciseMapping.push({old_workout_exercise_id: oldWorkout.workout_exercise_id, new_workout_exercise_id: workoutExercise.workout_exercise_id})
                            }
                        })
                        const newSetsOfWorkoutExercises: Array<SetTypeInsert> = [];
                        if(setsOfWorkoutExercises.data) {
                            setsOfWorkoutExercises.data.forEach((set: SetType) => {
                                const mappedWorkoutExerciseId = workoutExerciseMapping.find((item) => item.old_workout_exercise_id == set.workout_exercise_id)?.new_workout_exercise_id;
                                if(mappedWorkoutExerciseId) {
                                    newSetsOfWorkoutExercises.push({
                                        amount: set.amount,
                                        is_alternative: set.is_alternative,
                                        max: set.max,
                                        min: set.min,
                                        order_number: set.order_number,
                                        weight: set.weight,
                                        workout_exercise_id: mappedWorkoutExerciseId
                                    })
                                }
                            })
                            return await client.from("set").insert(newSetsOfWorkoutExercises).select("*");
                        } else {
                            return undefined;
                        }
                    } else {
                        return undefined;
                    }                        
                } else if(workoutRes.error) {
                    return undefined;
                }
            } else if(errorExerciseData) {
                return undefined;
            }
        } else {
        return;
        }
    }


    const deleteWorkoutsById = async (workouts_ids: Array<number>) => {
        if(workouts_ids.length > 0) {
            return await client.from("workout").delete().in('workout_id', workouts_ids);
        } else {
            return;
        }
    }

    const insertRestdays = async (workouts: Array<WorkoutTypeInsert>) => {
        if(workouts.length > 0) {
            return await client.from("workout").insert(workouts).select("*");
        } else {
            return;
        }
    }

    const updateWorkouts = async (updateData: Array<UpdateDataItem>) => {
        if(updateData.length > 0) {
            for (const updateItem of updateData) {
                await client
                  .from("workout")
                  .update(updateItem.updateObject)
                  .eq("workout_id", updateItem.id);
              }
        } else {
            return;
        }
    }

    const deepCopyExercise = async (exercises: Array<ExercisesOfWorkoutViewType>) => {
        const insertWorkoutExercises: Array<WorkoutExerciseTypeInsert> = [];
        let workoutExerciseIds: Array<number> = [];
       
        exercises.forEach((workoutExercise) => {
            if(workoutExercise.exercise_id && workoutExercise.order_number && workoutExercise.workout_id) {
                const newWorkoutExercise: WorkoutExerciseTypeInsert = {
                    exercise_id: workoutExercise.exercise_id,
                    order_number: workoutExercise.order_number,
                    workout_id: workoutExercise.workout_id,
                    alternative_exercise_id: workoutExercise.alternative_exercise_id,
                    notes: workoutExercise.notes
                }
                insertWorkoutExercises.push(newWorkoutExercise);
                if(workoutExercise.workout_exercise_id) {
                    workoutExerciseIds.push(workoutExercise.workout_exercise_id)
                } 
            }
        });
        
        const setsOfWorkoutExercises = await client.from("set").select("*").filter("workout_exercise_id", "in", `(${workoutExerciseIds.join(",")})`)
        const workoutExerciseRes = await client.from("workout_exercise").insert(insertWorkoutExercises).select("*");
        if(workoutExerciseRes.data) {
            const workoutExerciseMapping: Array<WorkoutExerciseMapping> = []
            workoutExerciseRes.data.forEach((workoutExercise: WorkoutExerciseType) => {
                const oldWorkout = exercises.find((item: ExercisesOfWorkoutViewType) => 
                    item.alternative_exercise_id == workoutExercise.alternative_exercise_id 
                    && item.exercise_id == workoutExercise.exercise_id
                    && item.notes == workoutExercise.notes 
                    && item.order_number == workoutExercise.order_number)
                if(oldWorkout && oldWorkout.workout_exercise_id) {
                    workoutExerciseMapping.push({old_workout_exercise_id: oldWorkout.workout_exercise_id, new_workout_exercise_id: workoutExercise.workout_exercise_id})
                }
            })
            const newSetsOfWorkoutExercises: Array<SetTypeInsert> = [];
            if(setsOfWorkoutExercises.data) {
                setsOfWorkoutExercises.data.forEach((set: SetType) => {
                    const mappedWorkoutExerciseId = workoutExerciseMapping.find((item) => item.old_workout_exercise_id == set.workout_exercise_id)?.new_workout_exercise_id;
                    if(mappedWorkoutExerciseId) {
                        newSetsOfWorkoutExercises.push({
                            amount: set.amount,
                            is_alternative: set.is_alternative,
                            max: set.max,
                            min: set.min,
                            order_number: set.order_number,
                            weight: set.weight,
                            workout_exercise_id: mappedWorkoutExerciseId
                        })
                    }
                })
                return await client.from("set").insert(newSetsOfWorkoutExercises).select("*");
            } else {
                return undefined;
            }
        } else {
            return undefined;
        }  
    }

    const deleteWorkoutsExercisesById = async (deleteExercises: {
        id: number,
        creator: string | null,
        exercise_id: number | null 
    }[], user_uid?: string) => {
        if(deleteExercises.length > 0) {
            const workoutExerciseIds = deleteExercises.map((item) => item.id);
            await client.from("workout_exercise").delete().in('workout_exercise_id', workoutExerciseIds);
            let deleteExerciseIds: Array<number> = [];
            deleteExercises.forEach((item) => {
                if(item.creator != null && item.exercise_id != null && user_uid == item.creator) {
                    deleteExerciseIds.push(item.exercise_id)
                }
            })
            return await client
                .from("exercise")
                .delete()
                .in('exercise_id', deleteExerciseIds);
          
        } else {
            return;
        }
    }

    const updateWorkoutExercises = async (updateData: Array<UpdateDataItem>) => {
        if(updateData.length > 0) {
            for (const updateItem of updateData) {
                await client
                  .from("workout_exercise")
                  .update(updateItem.updateObject)
                  .eq("workout_exercise_id", updateItem.id);
              }
        } else {
            return;
        }
    }

    return {
        deepCopyTraining, 
        deleteTrainingsById,
        updateTrainings,
        deepCopyWorkout, 
        deleteWorkoutsById, 
        insertRestdays, 
        updateWorkouts,
        deepCopyExercise,
        deleteWorkoutsExercisesById,
        updateWorkoutExercises
    };
}