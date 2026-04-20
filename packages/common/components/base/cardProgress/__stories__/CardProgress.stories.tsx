import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { CardProgress } from "../CardProgress";
import "@fontsource/inter";

export default {
  title: "Components/Base/CardProgress",
  component: CardProgress,
} as ComponentMeta<typeof CardProgress>;

const Template: ComponentStory<typeof CardProgress> = (args) => (
  <CardProgress {...args} />
);

export const CardProgressStory = Template.bind({});
CardProgressStory.args = {
  
};
