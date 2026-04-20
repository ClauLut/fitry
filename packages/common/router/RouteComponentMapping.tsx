import { AdminScreen } from "@monorepo/common/components/pages/AdminScreen";
import { ChatScreen } from "@monorepo/common/components/pages/ChatScreen";
import { CommunityScreen } from "@monorepo/common/components/pages/CommunityScreen";
import { CreateNewExercise } from "@monorepo/common/components/pages/createNewExercise/CreateNewExercise";
import { CreateNewPost } from "@monorepo/common/components/pages/createNewPost/CreateNewPost";
import { CreateNewPlan } from "@monorepo/common/components/pages/createNewPlan/CreateNewPlan";
import { CreateNewWorkout } from "@monorepo/common/components/pages/createNewWorkout/CreateNewWorkout";
import { Exercise } from "@monorepo/common/components/pages/exercise/Exercise";
import { FriendsList } from "@monorepo/common/components/pages/friendslist/FriendsList";
import { Imprint } from "@monorepo/common/components/pages/Imprint";
import { CompleteProfileFitFriend } from "@monorepo/common/components/pages/profile/completeProfile/CompleteProfileFitFriend";
import { CompleteProfileGymGroup } from "@monorepo/common/components/pages/profile/completeProfile/CompleteProfileGymGroup";
import { ProfileScreen } from "@monorepo/common/components/pages/profile/ProfileScreen";
import { PublicProfile } from "@monorepo/common/components/pages/profile/publicProfile/PublicProfile";
import { SettingsScreen } from "@monorepo/common/components/pages/settings/SettingsScreen";
import { CreateNewPassword } from "@monorepo/common/components/pages/signInOrUp/CreateNewPassword";
import { ResetPassword } from "@monorepo/common/components/pages/signInOrUp/ResetPassword";
import { SignIn } from "@monorepo/common/components/pages/signInOrUp/SignIn";
import { SignUpGymGroup } from "@monorepo/common/components/pages/signInOrUp/SignUpGymGroup";
import { SignUpUser } from "@monorepo/common/components/pages/signInOrUp/SignUpUser";
import { SplashScreen } from "@monorepo/common/components/pages/splashscreen/SplashScreen";
import { SharePlan } from "@monorepo/common/components/pages/sharePlan/SharePlan";
import { Training } from "@monorepo/common/components/pages/training/Training";
import { TrainingScreen } from "@monorepo/common/components/pages/TrainingScreen";
import { Workout } from "@monorepo/common/components/pages/workout/Workout";
import * as React from "react";
import { RootStackParamList } from "./RootStackParamList";
import { RouteContainer } from "./RouteContainer";
import { Preferences } from "@monorepo/common/components/pages/preferences/Preferences";
import { SplashScreenCommercial } from "@monorepo/common/components/pages/splashscreen/SplashScreenCommercial";
import { PublicGymProfile } from "@monorepo/common/components/pages/profile/publicGymProfile/PublicGymProfile";
import { Channel } from "@monorepo/common/components/pages/channel/Channel";
import { ConnectionSearch } from "@monorepo/common//components/pages/connectionSearch/ConnectionSearch";

type ComponentType = {
  name: keyof RootStackParamList;
  component: React.ReactNode;
  componentNative: React.ReactNode;
};

export const ScreenComponents: Array<ComponentType> = [
  {
    name: "Training",
    component: (
      <RouteContainer protected_route={true}>
        <TrainingScreen />
      </RouteContainer>
    ),
    componentNative: <TrainingScreen />,
  },
  {
    name: "Chat",
    component: (
      <RouteContainer protected_route={true}>
        <ChatScreen />
      </RouteContainer>
    ),
    componentNative: <ChatScreen />,
  },
  {
    name: "Profile",
    component: (
      <RouteContainer protected_route={true}>
        <ProfileScreen />
      </RouteContainer>
    ),
    componentNative: <ProfileScreen />,
  },
  {
    name: "Community",
    component: (
      <RouteContainer protected_route={true}>
        <CommunityScreen />
      </RouteContainer>
    ),
    componentNative: <CommunityScreen />,
  },
  {
    name: "CreateNewPassword",
    component: (
      <RouteContainer>
        <CreateNewPassword />
      </RouteContainer>
    ),
    componentNative: <CreateNewPassword />,
  },
  {
    name: "ResetPassword",
    component: (
      <RouteContainer>
        <ResetPassword />
      </RouteContainer>
    ),
    componentNative: <ResetPassword />,
  },
  {
    name: "SignUp",
    component: (
      <RouteContainer>
        <SignUpUser />
      </RouteContainer>
    ),
    componentNative: <SignUpUser />,
  },
  {
    name: "SignIn",
    component: (
      <RouteContainer>
        <SignIn />
      </RouteContainer>
    ),
    componentNative: <SignIn />,
  },
  {
    name: "SignUpGymGroup",
    component: (
      <RouteContainer>
        <SignUpGymGroup />
      </RouteContainer>
    ),
    componentNative: <SignUpGymGroup />,
  },
  {
    name: "SplashScreen",
    component: (
      <RouteContainer>
        <SplashScreen />
      </RouteContainer>
    ),
    componentNative: <SplashScreen />,
  },
  {
    name: "SplashScreenCommercialTraining",
    component: (
      <RouteContainer>
        <SplashScreenCommercial commercialType={"training"} />
      </RouteContainer>
    ),
    componentNative: <SplashScreen />,
  },
  {
    name: "SplashScreenCommercialCommunity",
    component: (
      <RouteContainer>
        <SplashScreenCommercial commercialType={"community"} />
      </RouteContainer>
    ),
    componentNative: <SplashScreen />,
  },
  {
    name: "Imprint",
    component: (
      <RouteContainer>
        <Imprint />
      </RouteContainer>
    ),
    componentNative: <Imprint />,
  },
  {
    name: "AdminScreen",
    component: (
      <RouteContainer protected_route={true} admin_only={true}>
        <AdminScreen />
      </RouteContainer>
    ),
    componentNative: <AdminScreen />,
  },
  {
    name: "CreateNewPlan",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewPlan />
      </RouteContainer>
    ),
    componentNative: <CreateNewPlan />,
  },
  {
    name: "Plan",
    component: (
      <RouteContainer protected_route={true}>
        <Training />
      </RouteContainer>
    ),
    componentNative: <Training />,
  },
  {
    name: "CreateNewWorkout",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewWorkout />
      </RouteContainer>
    ),
    componentNative: <CreateNewWorkout />,
  },
  {
    name: "Workout",
    component: (
      <RouteContainer protected_route={true}>
        <Workout />
      </RouteContainer>
    ),
    componentNative: <Workout />,
  },
  {
    name: "CreateNewExercise",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewExercise />
      </RouteContainer>
    ),
    componentNative: <CreateNewExercise />,
  },
  {
    name: "Exercise",
    component: (
      <RouteContainer protected_route={true}>
        <Exercise />
      </RouteContainer>
    ),
    componentNative: <Exercise />,
  },
  {
    name: "Settings",
    component: (
      <RouteContainer protected_route={true}>
        <SettingsScreen />
      </RouteContainer>
    ),
    componentNative: <SettingsScreen />,
  },
  {
    name: "CompleteProfileFitFriend",
    component: (
      <RouteContainer protected_route={true}>
        <CompleteProfileFitFriend />
      </RouteContainer>
    ),
    componentNative: <CompleteProfileFitFriend />,
  },
  {
    name: "CompleteProfileGymGroup",
    component: (
      <RouteContainer protected_route={true}>
        <CompleteProfileGymGroup />
      </RouteContainer>
    ),
    componentNative: <CompleteProfileGymGroup />,
  },
  {
    name: "FriendsList",
    component: (
      <RouteContainer protected_route={true}>
        <FriendsList />
      </RouteContainer>
    ),
    componentNative: <FriendsList />,
  },
  {
    name: "ConnectionSearch",
    component: (
      <RouteContainer protected_route={true}>
        <ConnectionSearch />
      </RouteContainer>
    ),
    componentNative: <ConnectionSearch />,
  },
  {
    name: "PublicProfile",
    component: (
      <RouteContainer>
        <PublicProfile />
      </RouteContainer>
    ),
    componentNative: <PublicProfile />,
  },
  {
    name: "PublicGymGroupProfile",
    component: (
      <RouteContainer>
        <PublicGymProfile />
      </RouteContainer>
    ),
    componentNative: <PublicGymProfile />,
  },
  {
    name: "SharePlan",
    component: (
      <RouteContainer protected_route={true}>
        <SharePlan />
      </RouteContainer>
    ),
    componentNative: <SharePlan />,
  },
  {
    name: "Preferences",
    component: (
      <RouteContainer protected_route={true}>
        <Preferences />
      </RouteContainer>
    ),
    componentNative: <Preferences />,
  },
  {
    name: "CreateNewPostPhoto",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewPost type="photo" />
      </RouteContainer>
    ),
    componentNative: <CreateNewPost type="photo" />,
  },
  {
    name: "CreateNewPostBeforeAfter",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewPost type="before_after" />
      </RouteContainer>
    ),
    componentNative: <CreateNewPost type="before_after" />,
  },
  {
    name: "CreateNewPostStatus",
    component: (
      <RouteContainer protected_route={true}>
        <CreateNewPost type="status" />
      </RouteContainer>
    ),
    componentNative: <CreateNewPost type="status" />,
  },
  /*TODO:{
    name: "Channel",
    component: (
      <RouteContainer protected_route={true}>
        <Channel />
      </RouteContainer>
    ),
    componentNative: <Channel />,
  },*/
];
