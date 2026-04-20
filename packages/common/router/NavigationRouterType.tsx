import {
  ColorCollections,
  ColorCollectionType,
} from "@monorepo/common/util/Colors";
import { IconType } from "@monorepo/common/util/Icons";
import { RootStackParamList } from "./RootStackParamList";

export type NavigationRouterProps = {
  initialRouteName: keyof RootStackParamList;
};

export type Screen = {
  name: keyof RootStackParamList;
  path: string;
  tab?: "Training" | "Chat" | "Profile" | "Community";
};

export interface TabScreen extends Screen {
  icon: {
    active: IconType;
    inactive: IconType;
  };
  colorCollection: ColorCollectionType;
}

export const TabScreens: Array<TabScreen> = [
  {
    name: "Training",
    path: "/training",
    icon: { active: "dumbbellLila500", inactive: "dumbbellGrey300" },
    colorCollection: ColorCollections.lila,
  },
  {
    name: "Community",
    path: "/community",
    icon: { active: "communityYellow500", inactive: "communityGrey300" },
    colorCollection: ColorCollections.yellow,
  },
  {
    name: "Chat",
    path: "/chat",
    icon: { active: "chatBlue500", inactive: "chatGrey300" },
    colorCollection: ColorCollections.blue,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: { active: "profileGreen500", inactive: "profileGrey300" },
    colorCollection: ColorCollections.green,
  },
];

export const Screens: Array<Screen> = [
  {
    name: "Training",
    path: "/training",
    tab: "Training",
  },
  {
    name: "Chat",
    path: "/chat",
    tab: "Chat",
  },
  {
    name: "Profile",
    path: "/profile",
    tab: "Profile",
  },
  {
    name: "Community",
    path: "/community",
    tab: "Community",
  },
  {
    name: "CreateNewPassword",
    path: "/create-new-password",
    tab: "Profile",
  },
  {
    name: "ResetPassword",
    path: "/reset-password",
  },
  {
    name: "SignUp",
    path: "/sign-up",
  },
  {
    name: "SignIn",
    path: "/sign-in",
  },
  {
    name: "SignUpGymGroup",
    path: "/sign-up-gymgroup",
  },
  {
    name: "SplashScreen",
    path: "/splash-screen",
  },
  {
    name: "SplashScreenCommercialTraining",
    path: "/splash-screen-training",
  },
  {
    name: "SplashScreenCommercialCommunity",
    path: "/splash-screen-community",
  },
  {
    name: "Imprint",
    path: "/imprint",
    tab: "Profile",
  },
  {
    name: "AdminScreen",
    path: "/admin",
  },
  {
    name: "CreateNewPlan",
    path: "/create-new-plan",
    tab: "Training",
  },
  {
    name: "Plan",
    path: "/plan",
    tab: "Training",
  },
  {
    name: "CreateNewWorkout",
    path: "/create-new-workout",
    tab: "Training",
  },
  {
    name: "Workout",
    path: "/workout",
    tab: "Training",
  },
  {
    name: "CreateNewExercise",
    path: "/create-new-exercise",
    tab: "Training",
  },
  {
    name: "Exercise",
    path: "/exercise",
    tab: "Training",
  },
  {
    name: "Settings",
    path: "/settings",
    tab: "Profile",
  },
  {
    name: "CompleteProfileFitFriend",
    path: "/complete-profile-fit-friend",
    tab: "Profile",
  },
  {
    name: "CompleteProfileGymGroup",
    path: "/complete-profile-gym-group",
    tab: "Profile",
  },
  {
    name: "FriendsList",
    path: "/friendslist",
    tab: "Profile",
  },
  {
    name: "ConnectionSearch",
    path: "/connection-search",
    tab: "Community",
  },
  {
    name: "PublicProfile",
    path: "/public-profile/:id",
    tab: "Community",
  },
  {
    name: "PublicGymGroupProfile",
    path: "/public-gymgroup-profile/:id",
    tab: "Community",
  },
  {
    name: "SharePlan",
    path: "/share-plan",
    tab: "Training",
  },
  {
    name: "Preferences",
    path: "/preferences",
    tab: "Profile",
  },
  {
    name: "CreateNewPostPhoto",
    path: "/create-new-photo",
    tab: "Community",
  },
  {
    name: "CreateNewPostBeforeAfter",
    path: "/create-new-before-after",
    tab: "Community",
  },
  {
    name: "CreateNewPostStatus",
    path: "/create-new-status",
    tab: "Community",
  },
  /*TODO:{
    name: "Channel",
    path: "/channel/:id",
    tab: "Chat",
  },*/
];
