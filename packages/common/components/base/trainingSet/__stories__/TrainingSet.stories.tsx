import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { TrainingSet } from "../TrainingSet";
import "@fontsource/inter";

export default {
  title: "Components/Base/TrainingSet",
  component: TrainingSet,
} as ComponentMeta<typeof TrainingSet>;

const Template: ComponentStory<typeof TrainingSet> = (args) => (
  <TrainingSet {...args} />
);

export const TrainingSetStory = Template.bind({});
TrainingSetStory.args = {
  weight: "kg",
};
