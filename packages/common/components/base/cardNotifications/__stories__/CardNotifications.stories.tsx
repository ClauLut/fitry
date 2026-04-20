import * as React from "react";
import "@fontsource/inter";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import { CardNotifications } from "../CardNotifications";

export default {
  title: "Components/Base/CardNotifications",
  component: CardNotifications,
} as ComponentMeta<typeof CardNotifications>;

const Template: ComponentStory<typeof CardNotifications> = (args) => (
  <CardNotifications {...args} src={ImageDefinitions.placeholderFitFriend} />
);

export const CardNotificationsInfo = Template.bind({});
CardNotificationsInfo.args = {
  infoText: "You got some applause from @anna_fit for your posting",
  approved: true,
  infoCard: true,
  linkProps: { linkTo: "Plan" },
};
