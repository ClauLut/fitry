import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { Post } from "../Post";
import "@fontsource/inter";

export default {
  title: "Components/Base/Post",
  component: Post,
} as ComponentMeta<typeof Post>;

const Template: ComponentStory<typeof Post> = (args) => (
  <Post {...args} />
);

export const PostStoryStatus = Template.bind({});
PostStoryStatus.args = {
    postingType: "status",
    timestamp: new Date(2023, 2, 11),
    title: "My first post",
    textContent: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    likedByCurrentUser: true
};

export const PostStoryBeforeAfter = Template.bind({});
PostStoryBeforeAfter.args = {
    postingType: "beforeAfter",
    timestamp: new Date(2023, 2, 11),
    title: "10 week difference",
    textContent: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout."
};

export const PostStoryPhoto = Template.bind({});
PostStoryPhoto.args = {
    postingType: "photo",
    timestamp: new Date(2023, 2, 11),
    textContent: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    likedByCurrentUser: true
};



