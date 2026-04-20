import * as React from "react";
import { ComponentStory, ComponentMeta } from "@storybook/react";
import { ModalStyle } from "../Modal";
import "@fontsource/inter";
import { PrimaryButton } from "../../primaryButton/PrimaryButton";
import styled from "styled-components";
import { View } from "../../../essentials/view/View";
import { Colors } from "../../../../util/Colors";

export default {
  title: "Components/Base/Modal",
  component: ModalStyle,
} as ComponentMeta<typeof ModalStyle>;

const Template: ComponentStory<typeof ModalStyle> = (args) => {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <>
      <PrimaryButton
        text={"Click to open"}
        type={"primary"}
        size={"md"}
        theme={"lila"}
        onClick={() => setOpen(true)}
      />
      {open && <ModalStyle {...args} onOutsideclick={() => setOpen(false)} />}
    </>
  );
};

export const InfoModalStory = Template.bind({});
InfoModalStory.args = {
  infoModal: true,
  okCancelModal: false,
  deleteCancelModal: false,
  buttonTextInfo: "Okay",
  title: "Info",
  body: "Infotext about something that happend",
};

export const okCancelModalStory = Template.bind({});
okCancelModalStory.args = {
  infoModal: false,
  okCancelModal: true,
  deleteCancelModal: false,
  title: "Info",
  body: "Infotext about something that happend",
};

export const deleteCancelModalStory = Template.bind({});
deleteCancelModalStory.args = {
  infoModal: false,
  okCancelModal: false,
  deleteCancelModal: true,
  title: "Info",
  body: "Infotext about something that happend",
};
