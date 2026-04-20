import { Database } from "./supabase";

export type GymGroupTypeInsert =
  Database["public"]["Tables"]["gymgroup"]["Insert"];
export type GymGroupType = Database["public"]["Tables"]["gymgroup"]["Row"];
export type GymGroupTypeUpdate =
  Database["public"]["Tables"]["gymgroup"]["Update"];
export type UserTypeInsert = Database["public"]["Tables"]["user"]["Insert"]; //role: "gymgroup_owner" | "fitfriend" | "admin"
export type UserType = Database["public"]["Tables"]["user"]["Insert"]; //role: "gymgroup_owner" | "fitfriend" | "admin"
export type UserTypeUpdate = Database["public"]["Tables"]["user"]["Update"];
export type UserSettingType =
  Database["public"]["Tables"]["user_setting"]["Row"];
export type UserSettingTypeInsert =
  Database["public"]["Tables"]["user_setting"]["Insert"];
export type UserSettingTypeUpdate =
  Database["public"]["Tables"]["user_setting"]["Update"];

export type TrainingTypeInsert =
  Database["public"]["Tables"]["training"]["Insert"];
export type TrainingType = Database["public"]["Tables"]["training"]["Row"];
export type TrainingUserypeInsert =
  Database["public"]["Tables"]["training_user"]["Insert"];

export type TrainingUserView =
  Database["public"]["Views"]["training_user_view"]["Row"];

export type WorkoutTypeInsert =
  Database["public"]["Tables"]["workout"]["Insert"];
export type WorkoutType = Database["public"]["Tables"]["workout"]["Row"];

export type ExerciseTypeInsert =
  Database["public"]["Tables"]["exercise"]["Insert"];
export type ExerciseType = Database["public"]["Tables"]["exercise"]["Row"];

export type ExerciseOptionsViewType =
  Database["public"]["Views"]["exercise_options"]["Row"];

export type WorkoutExerciseTypeInsert =
  Database["public"]["Tables"]["workout_exercise"]["Insert"];

export type WorkoutExerciseType =
  Database["public"]["Tables"]["workout_exercise"]["Row"];

export type SetType = Database["public"]["Tables"]["set"]["Row"];
export type SetTypeInsert = Database["public"]["Tables"]["set"]["Insert"];

export type ExercisesOfWorkoutViewType =
  Database["public"]["Views"]["exercises_of_workout"]["Row"];

export type SetsOfExerciseViewType =
  Database["public"]["Views"]["sets_of_exercise"]["Row"];

export type WorkoutTrackingTypeInsert =
  Database["public"]["Tables"]["workout_tracking"]["Insert"];

export type LogType = Database["public"]["Tables"]["log"]["Row"];
export type LogTypeInsert = Database["public"]["Tables"]["log"]["Insert"];

export type MuscleGroupsWorkoutViewType =
  Database["public"]["Views"]["muscle_groups_workout"]["Row"];
export type LogWorkoutTrackingViewType =
  Database["public"]["Views"]["log_workout_tracking"]["Row"];

export type FriendRequestTypeInsert =
  Database["public"]["Tables"]["friend_request"]["Insert"];

export type FriendRequestType =
  Database["public"]["Tables"]["friend_request"]["Row"];

export type GymgroupRequestTypeInsert =
  Database["public"]["Tables"]["gymgroup_request"]["Insert"];

export type GymgroupRequestType =
  Database["public"]["Tables"]["gymgroup_request"]["Row"];

export type LikeType = Database["public"]["Tables"]["like"]["Row"];

export type NotificationTypeInsert =
  Database["public"]["Tables"]["notification"]["Insert"];

export type NotificationType =
  Database["public"]["Tables"]["notification"]["Row"];

export type TagTypeInsert = Database["public"]["Tables"]["tag"]["Insert"];

export type NotificationStatusFriendRequest =
  Database["public"]["Views"]["notification_status_friend_request"]["Row"];

export type SharedPlanTypeInsert =
  Database["public"]["Tables"]["shared_plan"]["Insert"];
export type SharedPlanType = Database["public"]["Tables"]["shared_plan"]["Row"];

export type PostingTypeInsert =
  Database["public"]["Tables"]["posting"]["Insert"];
export type PostingType = Database["public"]["Tables"]["posting"]["Row"];
export type PostingReceiverTypeInsert =
  Database["public"]["Tables"]["posting_receiver"]["Insert"];

export type AggregatedPostingReceiverPostingType = Database["public"]["Views"]["aggregated_posting_receiver_postings"]["Row"];

export type ACTION_REGISTER_INSERT =
  Database["public"]["Tables"]["ACTION_REGISTER"]["Insert"];
export type ACTION_TO_SIGNUP_INSERT =
  Database["public"]["Tables"]["ACTION_TO_SIGN_UP"]["Insert"];

export type PostingReceiverPostingViewType =
  Database["public"]["Views"]["posting_receiver_posting"]["Row"];

export type ChannelType = Database["public"]["Tables"]["channel"]["Row"];
export type ChannelTypeInsert = Database["public"]["Tables"]["channel"]["Insert"];

export type MessageTypeInsert = Database["public"]["Tables"]["message"]["Insert"];
