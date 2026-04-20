import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { Breadcrumbs } from "../Breadcrumbs";
import "@fontsource/inter";

export default {
  title: "Components/Base/Breadcrumbs",
  component: Breadcrumbs,
} as ComponentMeta<typeof Breadcrumbs>;

const Template: ComponentStory<typeof Breadcrumbs> = (args) => {
  return <Breadcrumbs {...args} />
}

export const BreadcrumbStory = Template.bind({});
BreadcrumbStory.args = {
  items: ["Home", "Products", "Product Details"],
};
