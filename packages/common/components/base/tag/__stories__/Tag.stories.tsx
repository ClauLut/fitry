import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { Tag } from "../Tag";
import "@fontsource/inter";
import { Colors } from "../../../../util/Colors";

export default {
  title: "Components/Base/Tag",
  component: Tag,
} as ComponentMeta<typeof Tag>;

const Template: ComponentStory<typeof Tag> = (args) => {
    return (
        <Tag {...args} />
    )
};

export const TagStory = Template.bind({});
TagStory.args = {
  bgColor: Colors.Lila300,
  label: "Max Mustersohn"
};

export const TagCloseStory = Template.bind({});
TagCloseStory.args = {
  bgColor: Colors.Lila300,
  label: "Max Mustersohn",
  closeable: true
};

