import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { CardWorkout } from "../CardWorkout";
import "@fontsource/inter";
import { Colors } from "../../../../util/Colors";

export default {
  title: "Components/Base/CardWorkout",
  component: CardWorkout,
} as ComponentMeta<typeof CardWorkout>;

const Template: ComponentStory<typeof CardWorkout> = (args) => (
  <CardWorkout {...args} />
);

export const CardWorkoutStoryWeekdays = Template.bind({});
CardWorkoutStoryWeekdays.args = {
  workoutName: "Whole Body Training",
  trainingType: "weekdays",
  index: 0,
  color: Colors.Yellow500,
  trainingName: "Full Body Plan"
};

export const CardWorkoutStoryWeekdaysEditmode = Template.bind({});
CardWorkoutStoryWeekdaysEditmode.args = {
  workoutName: "Whole Body Training",
  trainingType: "weekdays",
  editMode: true,
  index: 0,
  color: Colors.Yellow500,
  trainingName: "Full Body Plan"
};

export const CardWorkoutStorySequential = Template.bind({});
CardWorkoutStorySequential.args = {
  workoutName: "Day 1 - Legs",
  trainingType: "sequential",
  index: 0,
  color: Colors.Blue500,
  trainingName: "Full Body Plan"
};

export const CardWorkoutStorySequentialEditmode = Template.bind({});
CardWorkoutStorySequentialEditmode.args = {
  workoutName: "Day 1 - Legs",
  trainingType: "sequential",
  editMode: true,
  index: 0,
  color: Colors.Blue500,
  trainingName: "Full Body Plan"
};



