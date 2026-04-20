import * as React from "react";
import { useClient } from "react-supabase";
import { MessageTypeInsert } from "../../../database/DataTypes";
import { RouterContext } from "../../../router/RouteContainer";
import { TextField } from "../form/textField/TextField";
import { PrimaryButton } from "../primaryButton/PrimaryButton";

export type ChatFormProps = {
  to_user: string;
  from_user: string;
  channel_id: number;
};

export const ChatForm: React.FunctionComponent<ChatFormProps> = (
  props: ChatFormProps
) => {
  const [newMessage, setNewMessage] = React.useState("");
  const client = useClient();
  const { user } = React.useContext(RouterContext);

  async function sendMessage(to_user: string, from_user: string) {
    const newMessageData: MessageTypeInsert = {
      channel_id: props.channel_id,
      content: newMessage,
      from_user: from_user,
      to_user: to_user,
    };
    const { data, error } = await client
      .from("message")
      .insert([newMessageData])
      .select("*");
    if (data) {
      //TODO: insert fitting channel id
      return await client
        .from("channel")
        .update({ lastMessage_id: data[0].id })
        .eq("channel_id", props.channel_id)
        .select("*");
    }
    if (error) {
      return undefined;
    }
  }

  function handleSend() {
    sendMessage(props.to_user, props.from_user);
  }

  React.useEffect(() => {});
  return (
    <>
      <TextField
        onChange={setNewMessage}
        value={newMessage}
        label={"your message"}
        labelId={"your-msg"}
        name={"your-msg"}
        theme={"blue"}
      />
      <PrimaryButton
        size="sm"
        type="primary"
        text="Send"
        theme="blue"
        onClick={handleSend}
        disabled={newMessage != "" ? false : true}
      />
    </>
  );
};
