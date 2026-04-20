import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { ExerciseLog } from "../ExerciseLog";
import "@fontsource/inter";

export default {
  title: "Components/Base/ExerciseLog",
  component: ExerciseLog,
} as ComponentMeta<typeof ExerciseLog>;

const Template: ComponentStory<typeof ExerciseLog> = (args) => (
  <ExerciseLog {...args} />
);

export const ExerciseLogStory = Template.bind({});
ExerciseLogStory.args = {
  weight: "kg",
};
