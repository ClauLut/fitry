import * as React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { CancelButton } from "../CancelButton";
import "@fontsource/inter";

export default {
  title: "Components/Base/CancelButton",
  component: CancelButton,
} as ComponentMeta<typeof CancelButton>;

const Template: ComponentStory<typeof CancelButton> = (args) => {
    return (
        <CancelButton {...args}/>
    )
};

export const CheckBoxStory = Template.bind({});
CheckBoxStory.args = {
  
};
