import * as React from "react";
import { useNavigator } from "../../../router/useNavigator";
import { ChatPreviewType } from "../../pages/ChatScreen";
import * as sc from "./ChatPreview.sc";

export type ChatPreviewProps = {} & ChatPreviewType;

export const ChatPreview: React.FunctionComponent<ChatPreviewProps> = (
  props: ChatPreviewProps
) => {
  const { navigateWithUrlParams } = useNavigator();
  React.useEffect(() => {
    console.log(props.channel_id, "channelid");
  }, [props.channel_id]);
  return (
    <sc.StyledRoot
      onClick={
        () => {
          console.log("test");
        }
        /*navigateWithUrlParams("Channel", props.channel_id, {
          id: props.channel_id,
        })*/
      }
    >
      {props.content}
    </sc.StyledRoot>
  );
};
