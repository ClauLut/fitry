import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { ActionButton } from "../ActionButton";
import "@fontsource/inter";

export default {
  title: "Components/Base/ActionButton",
  component: ActionButton,
} as ComponentMeta<typeof ActionButton>;

const Template: ComponentStory<typeof ActionButton> = (args) => {
  const options = [
    {
      label: "Option 1",
      onClick: () => console.log("Option 1 clicked"),
    },
    {
      label: "Option 2",
      onClick: () => console.log("Option 2 clicked"),
    },
    {
      label: "Option 3",
      onClick: () => console.log("Option 3 clicked"),
    },
  ]
  return (
    <ActionButton
      {...args}
      options={options}
    />
  );
};

export const ActionButtonStory = Template.bind({});
ActionButtonStory.args = {
  type: "primary",
  icon: "action",
  bgColorIcon: "Lila300",
  numOptions: 3,
};
