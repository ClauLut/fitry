import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { TextArea } from "../TextArea";
import "@fontsource/inter";

export default {
  title: "Components/Base/Form/TextArea",
  component: TextArea,
} as ComponentMeta<typeof TextArea>;

const Template: ComponentStory<typeof TextArea> = (args) => {
  const [value, setValue] = React.useState<string>();
  return (<TextArea {...args} value={value} onChange={setValue}/>)
}

export const TextFieldStory = Template.bind({});
TextFieldStory.args = {
  name: "Test TextArea",
  labelId: "test-id",
  theme: "yellow",
  label: "Name",
  required: true,
};
