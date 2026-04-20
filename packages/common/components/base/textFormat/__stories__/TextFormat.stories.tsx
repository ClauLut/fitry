import "@fontsource/inter";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import React from "react";
import { Typography } from "../../../../util/Typography";
import { TextFormat } from "../TextFormat";

export default {
  title: "Components/Base/TextFormat",
  component: TextFormat,
} as ComponentMeta<typeof TextFormat>;

const Template: ComponentStory<typeof TextFormat> = (args) => {
  return <TextFormat {...args}>test Text</TextFormat>;
};

export const TextFormatStories = Template.bind({});
TextFormatStories.args = {
  type: "body1Light",
};
