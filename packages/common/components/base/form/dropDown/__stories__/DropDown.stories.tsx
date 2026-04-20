import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { DropDown } from "../DropDown";
import "@fontsource/inter";
import { TextFormat } from "../../../textFormat/TextFormat";

export default {
  title: "Components/Base/Form/DropDown",
  component: DropDown,
} as ComponentMeta<typeof DropDown>;

const Template: ComponentStory<typeof DropDown> = (args) => {
  const [value, setValue] = React.useState<string>("");
  return (
    <>
      <TextFormat>{value}</TextFormat>
      <DropDown {...args} value={value} onChange={setValue} />
    </>)
};

export const DropDownStory = Template.bind({});
DropDownStory.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "blue",
  label: "Select",
  required: true,
  options: [
    {label: "female", value: "female_id"},
    {label: "male", value: "male_id"},
    {label: "divers", value: "divers_id"}
  ]
};

export const DropDownCustomInputStory = Template.bind({});
DropDownCustomInputStory.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "yellow",
  label: "Select or Type something",
  required: true,
  options: [
    {label: "female", value: "female_id"},
    {label: "male", value: "male_id"},
    {label: "divers", value: "divers_id"}
  ],
  withCustomInput: true
};
