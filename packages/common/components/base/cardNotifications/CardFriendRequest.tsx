import {
  FriendRequestType,
  NotificationType,
  UserType,
} from "@monorepo/common/database/DataTypes";
import * as React from "react";
import { useClient } from "react-supabase";
import { IconButton } from "../iconButton/IconButton";
import { TextFormat } from "../textFormat/TextFormat";

import { RouterContext } from "../../../router/RouteContainer";
import * as sc from "./CardNotifications.sc";
import { useTranslation } from "react-i18next";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";

export type CardFriendRequestProps = {
  friendRequestInfo: FriendRequestType;
  notification: NotificationType;
  senderName: string;
  profileImage: string;
};

export const CardFriendRequest: React.FunctionComponent<
  CardFriendRequestProps
> = ({
  notification,
  senderName,
  profileImage,
  friendRequestInfo,

  ...props
}: CardFriendRequestProps) => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const [approved, setApproved] = React.useState<boolean>();
  const [createdAt, setCreatedAt] = React.useState<Date | null>(null);
  const { addAllPostingReceivers } = useCommunityDatabase();
  const { t } = useTranslation();

  const connectedWithText =
    t("profile.notifications.connectAccepted") ?? "You are now connected with";
  const friendRequestText =
    t("profile.notifications.friendRequest") ??
    "You have a Friend Request from ";

  function acceptFriendRequest(senderUserId: string | null) {
    client
      .from("friend_request")
      .update({ status_id: 2 })
      .eq("requested_user_id", senderUserId)
      .eq("received_user_id", user?.user_uid)
      .select("created_at")
      .then((result) => {
        if (!result.error && result.data.length > 0) {
          const createdAt = result.data[0].created_at;
          setCreatedAt(new Date(createdAt));
          setApproved(true);
          if (user?.user_uid && senderUserId) {
            addAllPostingReceivers(senderUserId ?? "", user?.user_uid).then(
              (res) => {
                console.warn(res);
              }
            );
          }
        }
      });
  }

  function declineFriendRequest() {
    client
      .from("notification")
      .delete()
      .eq("notification_id", friendRequestInfo.notification_id)
      .select("*")
      .then((result) => {
        if (!result.error && result.data.length > 0) {
          const createdAt = result.data[0].created_at;
          setCreatedAt(new Date(createdAt));
          setApproved(false);
        }
      });
  }

  React.useEffect(() => {
    setApproved(friendRequestInfo.status_id === 2 ? true : false);
    setCreatedAt(new Date(friendRequestInfo.created_at));
  }, [friendRequestInfo]);

  return (
    <sc.StyledCardContainer>
      <sc.StyledImgContainer>
        <sc.StyledContainer>
          <sc.StyledImageCropper size={"sm"}>
            <sc.StyledProfileImage
              alt={"profile-image-" + senderName}
              src={profileImage}
            />
          </sc.StyledImageCropper>
        </sc.StyledContainer>
        <sc.StyledTextContainer>
          <TextFormat type={"inputLabel"}>
            {approved ? connectedWithText : friendRequestText}
            {senderName}
          </TextFormat>{" "}
          <sc.StyledTextFormat>
            {createdAt?.toLocaleDateString()}
          </sc.StyledTextFormat>
        </sc.StyledTextContainer>
      </sc.StyledImgContainer>{" "}
      <sc.StyledIconButtonContainer>
        {!approved && (
          <>
            <IconButton
              type={"primary"}
              icon={"checkWhite"}
              bgColor={"Green500"}
              size={"sm"}
              onClick={() => acceptFriendRequest(notification.sender_user_id)}
            />
            <IconButton
              type={"primary"}
              icon={"trashWhite"}
              bgColor={"WarningRed"}
              size={"sm"}
              onClick={declineFriendRequest}
            />
          </>
        )}
      </sc.StyledIconButtonContainer>
    </sc.StyledCardContainer>
  );
};
