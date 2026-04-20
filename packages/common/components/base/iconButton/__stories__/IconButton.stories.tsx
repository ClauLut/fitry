import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { IconButton } from "../IconButton";
import "@fontsource/inter";
import { Colors } from "../../../../util/Colors";

export default {
  title: "Components/Base/IconButton",
  component: IconButton,
} as ComponentMeta<typeof IconButton>;

const Template: ComponentStory<typeof IconButton> = (args) => (
  <IconButton {...args} />
);

export const IconButtonPrimarySm = Template.bind({});
IconButtonPrimarySm.args = {
  icon: "handsClappingWhite",
  size: "sm",
  type: "primary",
  bgColor: "Yellow500"
};

export const IconButtonSecondarySm = Template.bind({});
IconButtonSecondarySm.args = {
  icon: "handsClapping",
  size: "sm",
  type: "secondary",
};


export const IconButtonPrimaryBase = Template.bind({});
IconButtonPrimaryBase.args = {
  icon: "trashWhite",
  size: "base",
  type: "primary",
  bgColor: "Lila500"
};


export const IconButtonSecondaryBase = Template.bind({});
IconButtonSecondaryBase.args = {
  icon: "trash",
  size: "base",
  type: "secondary",
};






