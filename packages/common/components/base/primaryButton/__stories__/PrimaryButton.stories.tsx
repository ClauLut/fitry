import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { PrimaryButton } from "../PrimaryButton";
import "@fontsource/inter";

export default {
  title: "Components/Base/PrimaryButton",
  component: PrimaryButton,
} as ComponentMeta<typeof PrimaryButton>;

const Template: ComponentStory<typeof PrimaryButton> = (args) => (
  <PrimaryButton {...args} />
);

export const PrimaryButtonStory = Template.bind({});
PrimaryButtonStory.args = {
  theme: "lila",
  type: "primary",
  text: "ButtonText",
  size: "md",
};

/* export const SecondaryButtonStory = Template.bind({});
SecondaryButtonStory.args = {
  theme: "yellow",
  type: "secondary",
  text: "Primary",
}; */
/*
export const DisabledButtonStory = Template.bind({});
PrimaryButtonStory.args = {
  type: "disabled",
};

export const SmallPrimaryButtonStory = Template.bind({});
PrimaryButtonStory.args = {
  type: "secondary",
};

export const SmallSecondaryButtonStory = Template.bind({});
PrimaryButtonStory.args = {
  type: "secondary",
};

export const SmallDisabledButtonStory = Template.bind({});
PrimaryButtonStory.args = {
  type: "secondary",
}; */
