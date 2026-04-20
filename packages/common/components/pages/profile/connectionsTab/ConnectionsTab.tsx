import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { FriendRequestType } from "@monorepo/common/database/DataTypes";
import { FriendComponent } from "@monorepo/common/components/base/friendComponent/FriendComponent";

import * as sc from "./ConnectionsTab.sc";


export const ConnectionsTab: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const { fetchConnections } = useProfileDatabase();

  const [friendConnections, setFriendConnections] = React.useState<
    Array<FriendRequestType>
  >([]);

  useEffect(() => {
    if (user) {
      // refresh user connections
      fetchConnections(user.user_uid).then((res) => {
        console.warn(res, "connections");
        if (res.data) {
          setFriendConnections(res.data);
        }
      });
    }
  }, []);

  return (
    <sc.StyledInnerContainer>
      <TextFormat type={"body1Bold"} customLineHeight={"0px"}>
        {t("profile.yourConnections") ?? "Your Connections"}
      </TextFormat>
      <sc.StyledConnectionsContainer>
        {friendConnections.length > 0 &&
          friendConnections.map((data, key) => {
            const otherUserId =
              user?.user_uid == data.requested_user_id
                ? data.received_user_id
                : data.requested_user_id;
            return <FriendComponent userId={otherUserId} showButton={false} />;
          })}
      </sc.StyledConnectionsContainer>
    </sc.StyledInnerContainer>
  );
};
