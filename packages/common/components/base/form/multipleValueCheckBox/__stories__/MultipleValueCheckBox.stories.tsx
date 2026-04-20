import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { MultipleValueCheckBox } from "../MultipleValueCheckBox";
import "@fontsource/inter";
import { TextFormat } from "../../../textFormat/TextFormat";

export default {
  title: "Components/Base/Form/MultipleValueCheckBox",
  component: MultipleValueCheckBox,
} as ComponentMeta<typeof MultipleValueCheckBox>;

const Template: ComponentStory<typeof MultipleValueCheckBox> = (args) => {
  const [value, setValue] = React.useState<Array<string> | string>("");

  const handleChange = (newVal: string[] | string) => {
    setValue(newVal)
  }

  return (
    <>
      <TextFormat>{value}</TextFormat>
      <MultipleValueCheckBox {...args} value={value} onChange={handleChange} />
    </>)
};

export const MultipleValueCheckbox = Template.bind({});
MultipleValueCheckbox.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "lila",
  label: "Select",
  required: true,
  options: [
    {label: "Max Muster", value: "user_id_jdsnflksmdls"},
    {label: "Max Mustersohn", value: "user_id_jdfdsfsfsdf"},
    {label: "Max Musterdivers", value: "user_id_jdsnflksdsfsfdmdls"}
  ]
};

export const MultipleValueCheckboxSelectAll = Template.bind({});
MultipleValueCheckboxSelectAll.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "lila",
  label: "Select All enabled",
  required: false,
  options: [
    {label: "Max Muster", value: "user_id_jdsnflksmdls"},
    {label: "Max Mustersohn", value: "user_id_jdfdsfsfsdf"},
    {label: "Max Musterdivers", value: "user_id_jdsnflksdsfsfdmdls"}
  ],
  enableSelectAll: true
};


export const MultipleValueCheckboxWithCustomInput = Template.bind({});
MultipleValueCheckboxWithCustomInput.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "green",
  label: "Share Plan With...",
  required: false,
  options: [
    {label: "Juliane Mohr", value: "user_id_jdsnflksmdls"},
    {label: "Claudia Lutnik", value: "user_id_jdfdsfsfsdf"},
    {label: "Elizaveta Zaburunova", value: "user_id_jdsnflksdsfsfdmdls"}
  ],
  withCustomInput: true,
  createCustomTagOnBlur: false
};

export const MultipleValueCheckboxWithCustomInputAndCreateTagOnBlur = Template.bind({});
MultipleValueCheckboxWithCustomInputAndCreateTagOnBlur.args = {
  name: "Test DropDown",
  labelId: "test-id",
  theme: "green",
  label: "Create Tag...",
  required: false,
  options: [
    {label: "Spinning", value: "tag_id_jdsnflksmdls"},
    {label: "Cardio", value: "tag_id_jdfdsfsfsdf"},
    {label: "Crossfit", value: "tag_id_jdsnflksdsfsfdmdls"},
    {label: "Hiking", value: "tag_id_jdsnflksdsfsdsfdmdls"},
    {label: "Football", value: "tag_id_jdsnflksdsfssssdfdmdls"},
    {label: "Bodyweight", value: "tag_id_jdsnflksdsfssssdfdms"},
    {label: "Calisthenics", value: "tag_id_jdsasnflksdsfssssdfddls"},
  ],
  withCustomInput: true,
  createCustomTagOnBlur: true
};


