import styled from "styled-components";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { View } from "@monorepo/common/components/essentials/view/View";
import * as React from "react";
import { useClient } from "react-supabase";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useTranslation } from "react-i18next";
import { ChatPreview } from "@monorepo/common/components/base/chatPreview/ChatPreview";
import { ChatForm } from "@monorepo/common/components/base/chatForm/ChatForm";

type StyledDivProps = {
  bgColor: boolean;
};

const StyledDiv = styled(View)<StyledDivProps>`
  height: 500px;
  font-weight: bold;
`;

export type ChatPreviewType = {
  channel_id: string;
  content: string;
  created_at: string;
  from_user: string;
  to_user: string;
};

export const ChatScreen: React.FunctionComponent = () => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t, i18n } = useTranslation();
  const [previews, setPreviews] = React.useState<Array<ChatPreviewType>>();

  async function fetchPreviews(userId: string): Promise<ChatPreviewType[]> {
    const { data, error } = await client
      .from("chat_latest_messages")
      .select("*")
      .or(`from_user.eq.${userId},to_user.eq.${userId}`)
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    if (!data) {
      throw new Error();
    }

    const previews = data.map((message) => {
      /*let otherUser = {} as ChatPreviewType["otherUser"];

      if (message.from_user === userId) {
        otherUser = {
          firstName: message.firstname,
          lastName: message.lastname,
          pictureUrl: message.picture_url,
        };
      } else {
        otherUser = {
          firstName: message.firstname,
          lastName: message.lastname,
          pictureUrl: message.picture_url,
        };
      }

      return {
        channelId: message.id,
        content: message.content,
        timestamp: message.created_at,
        otherUser,
      };*/
      return message;
    });

    return previews;
  }

  React.useEffect(() => {
    /*TODO: uncomment
    updatePreviews();
    const channelsSubscription = client
      .channel("chat-room")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "message" },
        (payload) => {
          const { to_user, from_user } = payload.new;
          console.log("test UPDate", payload.new);
          if (to_user === user?.user_uid || from_user === user?.user_uid) {
            updatePreviews();
          }
        }
      )
      .subscribe();

    console.log(channelsSubscription);

    async function updatePreviews() {
      console.log("new");
      if (user) {
        const newPreviews = await fetchPreviews(user.user_uid as string);
        setPreviews(newPreviews);
        console.log(newPreviews, "preview");
      }
    }
    return () => {
      channelsSubscription.unsubscribe();
    };*/
  }, []);

  return (
    <StyledDiv bgColor={true}>
      <TextFormat type={"body1Regular"}>Coming soon...</TextFormat>
      {/*TODO:previews?.map((preview) => (
        <ChatPreview {...preview} />
      ))*/}
    </StyledDiv>
  );
};
