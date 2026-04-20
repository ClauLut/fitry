import {
  FriendRequestType,
  GymgroupRequestType,
  LikeType,
  NotificationType,
} from "@monorepo/common/database/DataTypes";
import * as React from "react";
import { useClient } from "react-supabase";
import { IconButton } from "../iconButton/IconButton";
import { TextFormat } from "../textFormat/TextFormat";

import { RouterContext } from "../../../router/RouteContainer";
import * as sc from "./CardNotifications.sc";
import { useTranslation } from "react-i18next";

export type CardGymgroupRequestProps = {
  likeInfo: LikeType;
  notification: NotificationType;
  senderName: string;
  profileImage: string;
};

export const CardLike: React.FunctionComponent<CardGymgroupRequestProps> = ({
  notification,
  senderName,
  profileImage,
  likeInfo,
  ...props
}: CardGymgroupRequestProps) => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const [postName, setPostName] = React.useState();
  const { t } = useTranslation();

  const likedYourPostText =
    t("profile.notifications.likedYourPost") ?? "liked your post ";

  React.useEffect(() => {
    client
      .from("posting")
      .select("title")
      .eq("posting_id", likeInfo.posting_id)
      .then((res) => {
        if (res.data) {
          setPostName(res.data[0].title);
        }
      });
  }, []);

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
            {senderName} {likedYourPostText} {postName}
          </TextFormat>{" "}
          <sc.StyledTextFormat>
            {new Date(notification.created_at).toLocaleDateString()}
          </sc.StyledTextFormat>
        </sc.StyledTextContainer>
      </sc.StyledImgContainer>{" "}
    </sc.StyledCardContainer>
  );
};
