import "@fontsource/inter";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import * as React from "react";
import { ProfileImage } from "../ProfileImage";


export default {
  title: "Components/Base/ProfileImage",
  component: ProfileImage,
} as ComponentMeta<typeof ProfileImage>;


const Template: ComponentStory<typeof ProfileImage> = (args) => (
  <ProfileImage {...args} src={ImageDefinitions.placeholderFitFriend} />
);

export const ProfileImageSm = Template.bind({});
ProfileImageSm.args = {
  size: "sm"
};


export const ProfileImageSmActive = Template.bind({});
ProfileImageSmActive.args = {
  size: "sm",
  active: true
};


export const ProfileImageMdWithLabel = Template.bind({});
ProfileImageMdWithLabel.args = {
  size: "md",
  label: "GymGroup"
};

export const ProfileImageMdWithLabelAndActive = Template.bind({});
ProfileImageMdWithLabelAndActive.args = {
  size: "md",
  label: "FitFriend",
  active: true
};
