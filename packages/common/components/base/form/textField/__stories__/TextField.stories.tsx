import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { TextField } from "../TextField";
import "@fontsource/inter";

export default {
  title: "Components/Base/Form/TextField",
  component: TextField,
} as ComponentMeta<typeof TextField>;

const Template: ComponentStory<typeof TextField> = (args) => {
  const [value, setValue] = React.useState<string>();
  return <TextField {...args} value={value} onChange={setValue}/>
};

export const TextFieldStory = Template.bind({});
TextFieldStory.args = {
  name: "Test TextField",
  labelId: "test-id",
  theme: "lila",
  label: "Name",
  required: true,
  minLength: 2
};
