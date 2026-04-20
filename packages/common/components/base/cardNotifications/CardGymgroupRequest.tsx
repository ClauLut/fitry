import {
  FriendRequestType,
  GymgroupRequestType,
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
  gymgroupRequestInfo: GymgroupRequestType;
  notification: NotificationType;
  senderName: string;
  profileImage: string;
};

export const CardGymgroupRequest: React.FunctionComponent<
  CardGymgroupRequestProps
> = ({
  notification,
  senderName,
  profileImage,
  gymgroupRequestInfo,

  ...props
}: CardGymgroupRequestProps) => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const [status, setStatus] = React.useState<number>();
  const [createdAt, setCreatedAt] = React.useState<Date | null>(null);
  const { t } = useTranslation();

  const connectedWithText =
    t("profile.notifications.gymgroupAccepted") ??
    "You have accepted the request from ";
  const gymgroupRequestText =
    t("profile.notifications.gymgroupRequest") ??
    "You have received a request to join from  ";
  const gymgroupRequestTextDeclined =
    t("profile.notifications.gymgroupRequestDeclined") ??
    "You have declined a request to join from  ";

  function updateRequestStatus(senderuserid: string | null, status: number) {
    if (!senderuserid || !gymgroupRequestInfo.gymgroup_id) return;

    client
      .from("gymgroup_request")
      .update({ status_id: status })
      .eq("user_id", senderuserid)
      .eq("gymgroup_id", gymgroupRequestInfo.gymgroup_id)
      //.eq("gymgroup_request.gymgroup_id", "public.gymgroup.id")
      .select("created_at")
      .then((result) => {
        if (!result.error && result.data.length > 0) {
          const createdAt = result.data[0].created_at;
          setCreatedAt(new Date(createdAt));
          setStatus(status);
        }
      });
  }

  React.useEffect(() => {
    setStatus(gymgroupRequestInfo.status_id || 2);
    setCreatedAt(
      gymgroupRequestInfo.created_at
        ? new Date(gymgroupRequestInfo.created_at)
        : null
    );
  }, [gymgroupRequestInfo]);

  function getDisplayText(status: number | undefined): string {
    if (status === 2) return connectedWithText;
    if (status === 3) return gymgroupRequestTextDeclined;
    return gymgroupRequestText;
  }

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
            {getDisplayText(status)}
            {senderName}
          </TextFormat>{" "}
          <sc.StyledTextFormat>
            {createdAt?.toLocaleDateString()}
          </sc.StyledTextFormat>
        </sc.StyledTextContainer>
      </sc.StyledImgContainer>{" "}
      <sc.StyledIconButtonContainer>
        {status == 1 && (
          <>
            <IconButton
              type={"primary"}
              icon={"checkWhite"}
              bgColor={"Green500"}
              size={"sm"}
              onClick={() =>
                updateRequestStatus(notification.sender_user_id, 2)
              }
            />
            <IconButton
              type={"primary"}
              icon={"trashWhite"}
              bgColor={"WarningRed"}
              size={"sm"}
              onClick={() =>
                updateRequestStatus(notification.sender_user_id, 3)
              }
            />
          </>
        )}
      </sc.StyledIconButtonContainer>
    </sc.StyledCardContainer>
  );
};
