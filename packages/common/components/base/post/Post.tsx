import {
  ActionButton,
  ActionMenuItem,
} from "@monorepo/common/components/base/actionButton/ActionButton";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Colors } from "@monorepo/common/util/Colors";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { NotificationTypeInsert } from "../../../database/DataTypes";
import { RouterContext } from "../../../router/RouteContainer";
import { blobToBase64 } from "../../../util/Helpers";
import { Icon } from "../../essentials/icon/Icon";
import { Link } from "../../essentials/link/Link";
import { Badge } from "../badge/Badge";
import * as sc from "./Post.sc";

export type Posting = {
  posting_id: number;
  type_id: number;
  timestamp: Date;
  creatorId: string;
  title?: string;
  text: string;
  image1?: string;
  image2?: string;
  applause: number;
  isGymGroup?: boolean;
};

export type PostProps = {
  posting: Posting;
  editMode?: boolean; //to show action menu in my profile screen
  actionMenu?: ActionMenuItem[];
  disabled?: boolean; //to disable like function in my profile screen
  gymGroupIds?: Array<number> | null;
  isOwnPost?: boolean;
  hide?: boolean;
};

export const Post: React.FunctionComponent<PostProps> = ({
  posting,
  disabled,
  editMode = false,
  actionMenu,
  gymGroupIds,
  isOwnPost,
  hide,
}) => {
  const { t } = useTranslation();
  const client = useClient();
  const [currentlyApplaused, setCurrentlyApplaused] = React.useState<boolean>();
  const [applause, setApplause] = React.useState<number>(0);
  const [image1, setImage1] = React.useState<string>();
  const [image2, setImage2] = React.useState<string>();
  const [username, setUsername] = React.useState<string>();
  const [gymGroups, setGymGroupNames] = React.useState<Array<string>>();
  const [notificationIds, setNotificationIds] = React.useState<Array<number>>();
  const [myLikeNotification, setMyLikeNotification] = React.useState<number>();
  const [creatorIsGymGroup, setCreatorIsGymGroup] = React.useState(false);
  const { user } = React.useContext(RouterContext);

  async function getApplause(postingId: number) {
    return await client.from("like").select("*").eq("posting_id", postingId);
  }

  async function getNotifications(ids: Array<number>) {
    return await client
      .from("notification")
      .select("*")
      .filter("notification_id", "in", `(${ids})`);
  }

  async function getImage(filepath: string) {
    return await client.storage.from("postingImages").download(`${filepath}`);
  }

  function insertApplause(postingId: number, postingCreator: string) {
    if (currentlyApplaused) {
      client
        .from("notification")
        .delete()
        .eq("notification_id", myLikeNotification)
        .select("*")
        .then((res) => {
          if (!res.error) {
            setCurrentlyApplaused(false);
            setApplause(applause != 0 ? applause - 1 : applause);
          }
        });
    } else {
      const newNotificationData: NotificationTypeInsert = {
        notification_type_id: 1,
        receiver_user_id: postingCreator,
        sender_user_id: user?.user_uid,
      };

      client
        .from("notification")
        .insert([newNotificationData])
        .select("*")
        .then((res) => {
          if (res.data) {
            client
              .from("like")
              .insert([
                {
                  notification_id: res.data[0].notification_id,
                  posting_id: postingId,
                },
              ])
              .select("*")
              .then((likeRes) => {
                if (likeRes.data) {
                  setCurrentlyApplaused(true);
                  setApplause(applause + 1);
                }
              });
          }
        });
    }
  }

  React.useEffect(() => {
    if (gymGroupIds && gymGroupIds != null && gymGroupIds[0] != null) {
      client
        .from("gymgroup")
        .select("name")
        .in("id", gymGroupIds)
        .then((res) => {
          const gymgroupNames: Array<string> = [];
          if (res.data) {
            res.data.forEach((item) => gymgroupNames.push(item.name));
            setGymGroupNames(gymgroupNames);
          }
        });
    }
  }, [gymGroupIds]);

  React.useEffect(() => {
    if (notificationIds && notificationIds.length > 0) {
      getNotifications(notificationIds).then((notification) => {
        if (notification.data) {
          const myNotification = notification.data.find(
            (item) => item.sender_user_id == user?.user_uid
          );
          if (myNotification) {
            setMyLikeNotification(myNotification.notification_id);
            setCurrentlyApplaused(true);
          } else {
            setCurrentlyApplaused(false);
          }
        } else {
          setCurrentlyApplaused(false);
        }
      });
    }
    setCurrentlyApplaused(false);
  }, [notificationIds]);

  React.useEffect(() => {
    client
      .from("user")
      .select("username,role")
      .eq("user_uid", posting.creatorId)
      .then((res) => {
        if (res.data) {
          setUsername(res.data[0].username);
          if (res.data[0].role == "gymgroup_owner") {
            setCreatorIsGymGroup(true);
          }
        }
      });

    getApplause(posting.posting_id).then((res) => {
      setApplause(res.data?.length ?? 0);
      setNotificationIds(res.data?.map((item) => item.notification_id));
    });

    if (posting.image1) {
      getImage(posting.image1).then((pictureRes) => {
        if (pictureRes.data) {
          blobToBase64(pictureRes.data).then((base64Res) => {
            if (typeof base64Res == "string") {
              setImage1(base64Res);
            }
          });
        }
      });
    }

    if (posting.image2) {
      getImage(posting.image2).then((pictureRes) => {
        if (pictureRes.data) {
          blobToBase64(pictureRes.data).then((base64Res) => {
            if (typeof base64Res == "string") {
              setImage2(base64Res);
            }
          });
        }
      });
    }
  }, []);

  return (
    <sc.PostingCard>
      <sc.OverlayPostingCard hide={hide}>
        {editMode && actionMenu && (
          <sc.StyledActionButtonContainer>
            <ActionButton
              size="sm"
              icon={"action"}
              type={"primary"}
              numOptions={2}
              options={actionMenu}
              bgColorIcon={"Green500"}
            />
          </sc.StyledActionButtonContainer>
        )}
        {posting.type_id === 1 && (
          <sc.StyledImageContainer>
            <sc.StyledImage
              src={image1 ?? ImageDefinitions.placeholderPostImage}
              alt="image placeholder"
            />
          </sc.StyledImageContainer>
        )}
        {posting.type_id === 2 && (
          <sc.StyledBeforeAfterContainer>
            <sc.StyledImageContainer>
              <sc.StyledImage
                src={image1 ?? ImageDefinitions.placeholderPostImage}
                alt="image placeholder"
              />
            </sc.StyledImageContainer>
            <sc.StyledImageContainer>
              <sc.StyledImage
                src={image2 ?? ImageDefinitions.placeholderPostImage}
                alt="image placeholder"
              />
            </sc.StyledImageContainer>
          </sc.StyledBeforeAfterContainer>
        )}

        <sc.PostingContent>
          <sc.TextContainer>
            <sc.PostingDetails>
              {isOwnPost ? (
                <sc.StyledTextFormat
                  type="smallBold"
                  customColor={Colors.Yellow500}
                >
                  {username}
                </sc.StyledTextFormat>
              ) : (
                <Link
                  withATag
                  to={
                    creatorIsGymGroup
                      ? "PublicGymGroupProfile"
                      : "PublicProfile"
                  }
                  params={{ userPublic_id: posting.creatorId }}
                  urlParamsId={username}
                >
                  <sc.StyledTextFormat
                    type="smallBold"
                    customColor={Colors.YellowText}
                  >
                    {username}
                  </sc.StyledTextFormat>
                </Link>
              )}

              <sc.StyledTextFormat
                type="smallBold"
                customColor={Colors.YellowText}
              >
                •
              </sc.StyledTextFormat>
              <sc.StyledTextFormat
                type="smallBold"
                customColor={Colors.YellowText}
              >
                {" "}
                {posting.timestamp.toLocaleDateString()}
              </sc.StyledTextFormat>
              <sc.BadgeContainer>
                {gymGroups &&
                  gymGroups.map((item) => {
                    return (
                      <Badge text={item} isSmall={false} type={"yellow"} />
                    );
                  })}
              </sc.BadgeContainer>
            </sc.PostingDetails>
            {posting.title && (
              <TextFormat type="subheading1Regular">{posting.title}</TextFormat>
            )}
            <TextFormat type="smallRegular">{posting.text}</TextFormat>
          </sc.TextContainer>
          <sc.ApplauseContainer>
            <sc.StyledTextFormat type="badgeTypo">
              {applause}
            </sc.StyledTextFormat>
            {isOwnPost && <Icon type={"handsClapping"} size="sm" />}
            {!isOwnPost && currentlyApplaused != undefined && (
              <IconButton
                icon={
                  currentlyApplaused ? "handsClappingWhite" : "handsClapping"
                }
                size={"md"}
                type={currentlyApplaused ? "primary" : "secondary"}
                bgColor="Yellow500"
                disabled={disabled}
                onClick={() =>
                  insertApplause(posting.posting_id, posting.creatorId)
                }
              />
            )}
          </sc.ApplauseContainer>
        </sc.PostingContent>
      </sc.OverlayPostingCard>
    </sc.PostingCard>
  );
};
