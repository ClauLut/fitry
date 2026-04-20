import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { ToolTip } from "../ToolTip";
import "@fontsource/inter";
import { Colors } from "../../../../util/Colors";

export default {
  title: "Components/Base/Tooltip",
  component: ToolTip,
} as ComponentMeta<typeof ToolTip>;

const Template: ComponentStory<typeof ToolTip> = (args) => (
  <ToolTip {...args} />
);

export const ToolTipStory = Template.bind({});
ToolTipStory.args = {
  icon: "handsClappingWhite",
  size: "sm",
  type: "primary",
  bgColor: "Yellow500",
  popupContent: "Some Despriction",
};
