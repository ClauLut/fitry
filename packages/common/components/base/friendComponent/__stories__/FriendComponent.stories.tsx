import "@fontsource/inter";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import * as React from "react";
import { FriendComponent } from "../FriendComponent";

export default {
  title: "Components/Base/FriendComponent",
  component: FriendComponent,
} as ComponentMeta<typeof FriendComponent>;

const Template: ComponentStory<typeof FriendComponent> = (args) => (
  <FriendComponent {...args} src={ImageDefinitions.placeholderFitFriend} />
);

export const FriendComponentFitFriend = Template.bind({});
FriendComponentFitFriend.args = {
  userName: "FitFriend",
  showButton: false,
  gymGroup: false,
};

export const FriendComponentFitFriendConnect = Template.bind({});
FriendComponentFitFriendConnect.args = {
  userName: "FitFriend",
  showButton: true,
  gymGroup: false,
};

export const FriendComponentGymGroup = Template.bind({});
FriendComponentGymGroup.args = {
  userName: "GymGroup",
  showButton: false,
  gymGroup: true,
};

export const FriendComponentGymGroupConnect = Template.bind({});
FriendComponentGymGroupConnect.args = {
  userName: "GymGroup",
  showButton: true,
  gymGroup: true,
};
