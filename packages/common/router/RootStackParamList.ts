import {
  ExercisesOfWorkoutViewType,
  SetsOfExerciseViewType,
  TrainingUserView,
  WorkoutType,
} from "../database/DataTypes";

export type WorkoutRouteParams = {
  workout?: WorkoutType;
  workout_id: number;
  plan_id: number;
  plan_name: string;
};

export type CreateNewWorkoutRouteParams = {
  plan_id: number;
  next_index: number;
  plan_name: string;
};

export type CreateNewExerciseRouteParams = {
  workout_id: number;
  plan_id: number;
  plan_name: string;
  next_exercise_index: number;
};

export type UserProfileRouteParams = {
  userPublic_id?: string;
  id?: string;
};

export type GymgroupProfileRouteParams = {
  userPublic_id?: string;
  id?: string;
};

export type ExerciseRouteParams = {
  sets?: Array<SetsOfExerciseViewType>;
  exercise?: ExercisesOfWorkoutViewType;
  workout_exercise_id: number;
  workout_name: string;
  workout_id: number;
  plan_name: string;
  plan_id: number;
  workoutTrackingId?: number;
};

export type SharePlanRouteParams = {
  plan_id: number;
  plan_name: string;
};

export type ChannelRouteParams = {
  id: string;
};

export type RootStackParamList = {
    Training: undefined;
    Chat: undefined;
    Profile: undefined;
    Community: undefined;
    ResetPassword: undefined;
    CreateNewPassword: undefined;
    SignUp: undefined;
    SignIn: undefined;
    SplashScreen: undefined;
    Imprint: undefined;
    SignUpGymGroup: undefined;
    AdminScreen: undefined;
    CreateNewPlan: undefined;
    PublicProfile: UserProfileRouteParams;
    PublicGymGroupProfile: GymgroupProfileRouteParams;
    FriendsList: undefined;
    ConnectionSearch: undefined;
    Plan: { plan?: TrainingUserView | undefined; plan_id: string };
    CreateNewWorkout: CreateNewWorkoutRouteParams;
    Workout: WorkoutRouteParams;
    CreateNewExercise: CreateNewExerciseRouteParams;
    Exercise: ExerciseRouteParams;
    Settings: undefined;
    CompleteProfileFitFriend: undefined;
    CompleteProfileGymGroup: undefined;
    UserProfile: UserProfileRouteParams;
    SharePlan: SharePlanRouteParams;
    Preferences: undefined;
    SplashScreenCommercialTraining: undefined;
    SplashScreenCommercialCommunity: undefined;
    CreateNewPostPhoto: undefined;
    CreateNewPostBeforeAfter: undefined;
    CreateNewPostStatus: undefined;
    /*TODO:Channel: ChannelRouteParams;*/
};
