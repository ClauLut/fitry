import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { NumberField } from "../NumberField";
import "@fontsource/inter";

export default {
  title: "Components/Base/Form/NumberField",
  component: NumberField,
} as ComponentMeta<typeof NumberField>;

const Template: ComponentStory<typeof NumberField> = (args) => {
  const [value, setValue] = React.useState<number | string>();
  return (<NumberField {...args} value={value} onChange={setValue}/>)
}

export const NumberFieldStory = Template.bind({});
NumberFieldStory.args = {
  name: "Test NumberField",
  labelId: "test-id",
  theme: "lila",
  label: "Num",
  required: true,
  min: 1,
  max: 3
};
