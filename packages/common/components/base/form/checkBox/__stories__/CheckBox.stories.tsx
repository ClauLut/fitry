import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { CheckBox } from "../CheckBox";
import "@fontsource/inter";

export default {
  title: "Components/Base/Form/CheckBox",
  component: CheckBox,
} as ComponentMeta<typeof CheckBox>;

const Template: ComponentStory<typeof CheckBox> = (args) => {
    const [isChecked, setIsChecked] = React.useState<boolean>(false); 
    return (
        <CheckBox checked={isChecked} {...args} setIsChecked={setIsChecked} />
    )
};

export const CheckBoxStory = Template.bind({});
CheckBoxStory.args = {
  name: "Test TextField",
  labelId: "test-id",
  theme: "lila",
  label: "Name",
};
