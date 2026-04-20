import { RouterContext } from "@monorepo/common/router/RouteContainer";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { useNavigator } from "../../../router/useNavigator";
import { Loading } from "../../base/loading/Loading";
import { ChannelRouteParams } from "@monorepo/common/router/RootStackParamList";
import { useRouterState } from "../../../util/hooks/useRouterState";
import { ChannelType } from "../../../database/DataTypes";
import { InfoErrorContainer } from "../../base/form/textField/TextField.sc";
import { InformationMessage } from "../../base/informationMessage/InformationMessage";
import { ChatForm } from "../../base/chatForm/ChatForm";

export const Channel: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const [loading, setLoading] = React.useState<boolean>(false);
  const { useUrlParams } = useNavigator();
  const [channelInfo, setChannelInfo] = React.useState<ChannelType>();
  const [otherUserId, setOtherUserId] = React.useState<string>();
  const { id } = useUrlParams();
  //@ts-ignore
  const { id: paramsId }: ChannelRouteParams = useRouterState();

  React.useEffect(() => {
    setLoading(true);
    client
      .from("channel")
      .select("*")
      .eq("channel_id", id ?? paramsId)
      .then((res) => {
        if (res.data) {
          const resData = res.data[0];
          setChannelInfo(res.data[0]);
          if (resData.users[0] != user?.user_uid) {
            setOtherUserId(resData.users[0]);
          } else {
            setOtherUserId(resData.users[1]);
          }
        }
        setLoading(false);
      });
  }, [id, paramsId]);

  if (
    user?.user_uid &&
    channelInfo?.users &&
    channelInfo?.users?.length > 1 &&
    (channelInfo.users[0] == user?.user_uid ||
      channelInfo.users[1] == user?.user_uid)
  ) {
    return (
      <>
        {otherUserId && (
          <ChatForm
            channel_id={channelInfo.channel_id}
            from_user={user.user_uid}
            to_user={otherUserId}
          />
        )}
      </>
    );
  } else if (loading) {
    return <Loading />;
  } else {
    return (
      <InformationMessage
        type={"error"}
        message={"no-access"}
        buttonTextInfo={""}
        to={"Chat"}
      />
    );
  }
};
