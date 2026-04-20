import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { Badge } from "../Badge";
import "@fontsource/inter";

export default {
  title: "Components/Base/Badge",
  component: Badge,
} as ComponentMeta<typeof Badge>;

const Template: ComponentStory<typeof Badge> = (args) => (
  <Badge {...args} />
);

export const BadgeSubtle = Template.bind({});
BadgeSubtle.args = {
  text: "subtle badge",
  type: "subtle"
};

export const BadgeWarning = Template.bind({});
BadgeWarning.args = {
  text: "warning badge",
  type: "warning"
};


export const BadgeBlue = Template.bind({});
BadgeBlue.args = {
  text: "blue badge",
  type: "blue"
};

export const BadgeLila = Template.bind({});
BadgeLila.args = {
  text: "lila badge",
  type: "lila"
};

export const BadgeYellow = Template.bind({});
BadgeYellow.args = {
  text: "yellow badge",
  type: "yellow"
};

export const BadgeGreen = Template.bind({});
BadgeGreen.args = {
  text: "green badge",
  type: "green"
};

export const BadgeSmall = Template.bind({});
BadgeSmall.args = {
  text: "2",
  type: "lila",
  isSmall: true
};


