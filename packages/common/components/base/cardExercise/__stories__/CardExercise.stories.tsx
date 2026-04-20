import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { CardExercise } from "../CardExercise";
import "@fontsource/inter";

export default {
  title: "Components/Base/CardExercise",
  component: CardExercise,
} as ComponentMeta<typeof CardExercise>;

const Template: ComponentStory<typeof CardExercise> = (args) => (
  <CardExercise {...args} />
);

export const CardExerciseStory = Template.bind({});
CardExerciseStory.args = {
  editMode: false,
  exerciseName: "Leg Press"
};

export const CardExerciseStoryEditmode = Template.bind({});
CardExerciseStoryEditmode.args = {
  editMode: true,
  exerciseName: "Leg Press"
};




