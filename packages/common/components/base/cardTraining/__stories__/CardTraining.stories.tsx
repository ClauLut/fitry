import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { CardTraining } from "../CardTraining";
import "@fontsource/inter";

export default {
  title: "Components/Base/CardTraining",
  component: CardTraining,
} as ComponentMeta<typeof CardTraining>;

const Template: ComponentStory<typeof CardTraining> = (args) => (
  <CardTraining {...args} />
);

export const CardTrainingStoryWeekdays = Template.bind({});
CardTrainingStoryWeekdays.args = {
  trainingName: "Beginner Plan",
  trainingType: "weekdays"
};

export const CardTrainingStoryEditMode = Template.bind({});
CardTrainingStoryEditMode.args = {
  trainingName: "Beginner Plan",
  trainingType: "weekdays",
  editMode: true
};

export const CardTrainingStorySequential = Template.bind({});
CardTrainingStorySequential.args = {
  trainingName: "Push/Pull Plan",
  trainingType: "sequential"
};



