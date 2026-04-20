import { FriendComponent } from "@monorepo/common/components/base/friendComponent/FriendComponent";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { View } from "@monorepo/common/components/essentials/view/View";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import styled from "styled-components";
import {
  FriendRequestType,
  GymgroupRequestType,
} from "../../../database/DataTypes";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { useCommunityDatabase } from "../../../util/hooks/useCommunityDatabase";

const StyledCardContainer = styled(View)`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const FriendsList: React.FunctionComponent = () => {
  const client = useClient();
  const [signedOut, setSignedOut] = React.useState<boolean>(false);
  const { t } = useTranslation();
  const { user } = React.useContext(RouterContext);

  const [friendConnections, setFriendConnections] = useState<
    Array<FriendRequestType>
  >([]);
  const [gymgroupRequests, setGymGroupRequests] = useState<
    Array<GymgroupRequestType>
  >([]);

  async function getFriendConnections() {
    const result = await client
      .from("friend_request")
      .select("*")
      .or(
        `requested_user_id.eq.${user?.user_uid},received_user_id.eq.${user?.user_uid}`
      )
      .eq("status_id", 2);
    return result;
  }

  async function getGymConnections() {
    const result = await client
      .from("gymgroup_request")
      .select("*")
      .eq("user_id", user?.user_uid)
      .eq("status_id", 2)
      .order("gymgroup_request_id", { ascending: true });
    return result;
  }

  useEffect(() => {
    getFriendConnections().then((res) => {
      if (res.data) {
        setFriendConnections([...friendConnections, ...res.data]);
      }
    });
    getGymConnections().then((res) => {
      if (res.data) {
        setGymGroupRequests([...gymgroupRequests, ...res.data]);
      }
    });
  }, []);

  if (signedOut) {
    return <RedirectRoute to={"SplashScreen"} />;
  } else {
    return (
      <>
        <CancelButton
          to="Profile"
          withoutText={true}
          bgColorButton="Green300"
        />
        <TextFormat type={"body1Bold"}>
          {t("profile.yourGymGroups") ?? "Your GymGroups"}
        </TextFormat>

        <StyledCardContainer>
          {gymgroupRequests.length > 0 &&
            gymgroupRequests.map((data, key) => {
              if (data.gymgroup_id != null) {
                return (
                  <FriendComponent
                    userId={data.gymgroup_id}
                    showButton={false}
                    gymGroup={true}
                  />
                );
              }
            })}
          {gymgroupRequests.length == 0 && (
            <TextFormat marginBlock={0}>{t("profile.noGymGroups")}</TextFormat>
          )}
        </StyledCardContainer>
        <TextFormat type={"body1Bold"}>
          {t("profile.yourConnections") ?? "Your Connections"}
        </TextFormat>

        <StyledCardContainer>
          {friendConnections.length > 0 &&
            friendConnections.map((data, key) => (
              <FriendComponent
                userId={
                  user?.user_uid == data.requested_user_id
                    ? data.received_user_id
                    : data.requested_user_id
                }
                showButton={false}
              />
            ))}
          {friendConnections.length == 0 && (
            <TextFormat marginBlock={0}>{t("profile.noFitFriends")}</TextFormat>
          )}
        </StyledCardContainer>
      </>
    );
  }
};
