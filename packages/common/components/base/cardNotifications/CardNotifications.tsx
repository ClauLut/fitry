import {
  FriendRequestType,
  GymgroupRequestType,
  LikeType,
  NotificationType,
  SharedPlanType,
} from "@monorepo/common/database/DataTypes";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import * as React from "react";
import { useClient } from "react-supabase";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { CardFriendRequest } from "./CardFriendRequest";
import { CardSharedPlan } from "./CardSharedPlan";
import { CardGymgroupRequest } from "./CardGymgroupRequest";
import { CardLike } from "./CardLike";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export type CardNotificationsProps = {
  notificationId: number | null;
  notification: NotificationType;
};

export const CardNotifications: React.FunctionComponent<
  CardNotificationsProps
> = ({ notification, ...props }: CardNotificationsProps) => {
  const client = useClient();
  const { fetchProfileImage } = useProfileDatabase();
  const [senderName, setSenderName] = React.useState("");
  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderFitFriend
  );
  const [additionalInfos, setAdditionalInfos] = React.useState<
    SharedPlanType | FriendRequestType | GymgroupRequestType | LikeType
  >();

  React.useEffect(() => {
    client
      .from("user")
      .select("username,picture_url")
      .eq("user_uid", notification.sender_user_id)
      .then((userRes) => {
        if (userRes.data) {
          const currentUser = userRes.data[0];
          setSenderName(currentUser.username);
          if (currentUser.picture_url != null) {
            fetchProfileImage(currentUser.picture_url).then((pictureRes) => {
              if (pictureRes) {
                if (pictureRes.data) {
                  blobToBase64(pictureRes.data).then((base64Res) => {
                    if (typeof base64Res == "string") {
                      setProfileImage(base64Res);
                    }
                  });
                }
              }
            });
          } else {
            //placeholder picture
            setProfileImage(ImageDefinitions.placeholderFitFriend);
          }
        }
      });
  }, []);

  React.useEffect(() => {
    if (notification.notification_type_id == 1) {
      //like
      client
        .from("like")
        .select("*")
        .eq("notification_id", notification.notification_id)
        .then((res) => {
          if (res.data) {
            setAdditionalInfos(res.data[0]);
          }
        });
    }
    if (notification.notification_type_id == 2) {
      //comment
    }
    if (notification.notification_type_id == 3) {
      //shared_plan
      client
        .from("shared_plan")
        .select("*")
        .eq("notification_id", notification.notification_id)
        .then((res) => {
          if (res.data) {
            setAdditionalInfos(res.data[0]);
          }
        });
    }
    if (notification.notification_type_id == 4) {
      //gymgroup_request
      client
        .from("gymgroup_request")
        .select("*")
        .eq("notification_id", notification.notification_id)
        .then((res) => {
          if (res.data) {
            setAdditionalInfos(res.data[0]);
          }
        });
    }
    if (notification.notification_type_id == 5) {
      //friend_request
      client
        .from("friend_request")
        .select("*")
        .eq("notification_id", notification.notification_id)
        .then((res) => {
          if (res.data) {
            setAdditionalInfos(res.data[0]);
          }
        });
    }
  }, []);

  if (notification.notification_type_id == 1 && additionalInfos) {
    return (
      <CardLike
        likeInfo={additionalInfos as LikeType}
        notification={notification}
        senderName={senderName}
        profileImage={profileImage}
      />
    );
  } else if (notification.notification_type_id == 3 && additionalInfos) {
    return (
      <CardSharedPlan
        sharedPlanInfo={additionalInfos as SharedPlanType}
        notification={notification}
        senderName={senderName}
        date={notification.created_at}
      />
    );
  } else if (notification.notification_type_id == 5 && additionalInfos) {
    return (
      <CardFriendRequest
        friendRequestInfo={additionalInfos as FriendRequestType}
        notification={notification}
        senderName={senderName}
        profileImage={profileImage}
      />
    );
  } else if (notification.notification_type_id == 4 && additionalInfos) {
    return (
      <>
        <CardGymgroupRequest
          gymgroupRequestInfo={additionalInfos as GymgroupRequestType}
          notification={notification}
          senderName={senderName}
          profileImage={profileImage}
        />
      </>
    );
  } else {
    return <></>;
  }
};
