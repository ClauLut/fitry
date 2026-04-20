import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import { Tabset } from "@monorepo/common/components/base/tabset/Tabset";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { NotificationTab } from "@monorepo/common/components/pages/profile/notificationTab/NotificationTab";
import { PostingTab } from "@monorepo/common/components/pages/profile/postingTab/PostingsTabFitFriend";
import {
  FriendRequestType,
  GymgroupRequestType,
} from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { UserOptionType } from "@monorepo/common/util/hooks/intialScrolling/useLoadUsers";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import * as React from "react";
import { useTranslation } from "react-i18next";

import { FriendComponent } from "@monorepo/common/components/base/friendComponent/FriendComponent";
import { useClient } from "react-supabase";
import * as sc from "./ProfileScreenFitFriend.sc";

export const ProfileScreeFitFriend: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const client = useClient();
  const [options, setOptions] = React.useState<Array<UserOptionType>>([]);
  const { fetchProfileImage } = useProfileDatabase();

  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderFitFriend
  );
  const [friendConnections, setFriendConnections] = React.useState<
    Array<FriendRequestType>
  >([]);
  const [gymgroupRequests, setGymGroupRequests] = React.useState<
    Array<GymgroupRequestType>
  >([]);
  React.useState<UserOptionType>();
  const { user } = React.useContext(RouterContext);

  const tabs = [
    { name: t("profile.tabConnections") ?? "Connections" },
    { name: t("profile.tabNotifications") ?? "Notifications" },
    { name: t("profile.tabPostings") ?? "Postings" },
  ];
  const [activeTab, setActiveTab] = React.useState<number>(0);

  async function getFriendConnections(count: number) {
    const result = await client
      .from("friend_request")
      .select("*")
      .or(
        `requested_user_id.eq.${user?.user_uid},received_user_id.eq.${user?.user_uid}`
      )
      .eq("status_id", 2)
      .order("friend_requestid", { ascending: true })
      .range(0, count - 1);
    return result;
  }

  async function getGymConnections(count: number) {
    const result = await client
      .from("gymgroup_request")
      .select("*")
      .eq("user_id", user?.user_uid)
      .eq("status_id", 2)
      .order("gymgroup_request_id", { ascending: true })
      .range(0, count - 1);
    return result;
  }

  React.useEffect(() => {
    refreshConnections();
  }, []);

  const refreshConnections = () => {
    getFriendConnections(3).then((res) => {
      if (res.data) {
        setFriendConnections(res.data);
      }
    });
    getGymConnections(3).then((res) => {
      if (res.data) {
        setGymGroupRequests(res.data);
      }
    });
  };

  React.useEffect(() => {
    client
      .from("user")
      .select("picture_url")
      .eq("user_uid", user?.user_uid)
      .then((userRes) => {
        if (userRes.data && userRes.data.length > 0) {
          const currentUser = userRes.data[0];
          /* setUserName(currentUser.username); */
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
            setProfileImage(`${ImageDefinitions.placeholderFitFriend}`);
          }
        }
      });
  }, []);

  return (
    <>
      <sc.StyledColorContainer>
        <sc.StyledIconContainer>
          <Link to={"Settings"} withATag>
            <IconButton
              icon={"settings"}
              type={"primary"}
              size={"base"}
              bgColor={"Green500"}
            />
          </Link>
        </sc.StyledIconContainer>
        <sc.StyledHeaderContainer>
          <ProfileImage
            src={profileImage}
            size={"md"}
            alt={"skdfj"}
          ></ProfileImage>
          <sc.StyledTextContainer>
            <TextFormat type={"body1Bold"} marginBlock={0}>
              {user?.firstname} {user?.lastname}
            </TextFormat>
            <TextFormat type={"smallBold"}>@{user?.username}</TextFormat>
          </sc.StyledTextContainer>
        </sc.StyledHeaderContainer>
        <sc.StyledIconFriendsContainer>
          <Link to={"FriendsList"} withATag>
            <IconButton icon={"friends"} type={"secondary"} size={"base"} />
          </Link>
        </sc.StyledIconFriendsContainer>
      </sc.StyledColorContainer>

      <sc.StyledWhiteContainer>
        <sc.StyledTabsetContainer id="top-view">
          <Tabset
            tabs={tabs}
            active={activeTab}
            setActiveTab={setActiveTab}
            color={Colors.Green500}
            textColor={Colors.Grey500}
          />
        </sc.StyledTabsetContainer>
        {activeTab === 0 && (
          <>
            <sc.StyledInnerContainer>
              <sc.StyledHeadingContainer>
                <TextFormat type={"body1Bold"}>
                  {t("profile.yourConnections") ?? "Your Connections"}
                </TextFormat>
                <sc.StyledSeeAll withATag to="FriendsList">
                  <TextFormat
                    type={"inputLabel"}
                    marginBlock={0}
                    customColor={Colors.Green500}
                  >
                    {t("profile.seeAll") ?? "See All"}
                  </TextFormat>
                </sc.StyledSeeAll>
              </sc.StyledHeadingContainer>
              <sc.StyledConnectionsContainer>
                {friendConnections.length > 0 &&
                  friendConnections.map((data, key) => {
                    const otherUserId =
                      user?.user_uid == data.requested_user_id
                        ? data.received_user_id
                        : data.requested_user_id;
                    return (
                      <FriendComponent
                        userId={otherUserId}
                        showButton={false}
                      />
                    );
                  })}
              </sc.StyledConnectionsContainer>
              {friendConnections.length == 0 && (
                <TextFormat marginBlock={0}>
                  {t("profile.noFitFriends")}
                </TextFormat>
              )}
            </sc.StyledInnerContainer>
            <sc.StyledInnerContainer>
              <sc.StyledHeadingContainer>
                <TextFormat type={"body1Bold"}>
                  {t("profile.yourGymGroups") ?? "Your GymGroups"}
                </TextFormat>
                <sc.StyledSeeAll withATag to="FriendsList">
                  <TextFormat
                    type={"inputLabel"}
                    marginBlock={0}
                    customColor={Colors.Green500}
                  >
                    {t("profile.seeAll") ?? "See All"}
                  </TextFormat>
                </sc.StyledSeeAll>
              </sc.StyledHeadingContainer>

              <sc.StyledConnectionsContainer>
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
              </sc.StyledConnectionsContainer>
              {gymgroupRequests.length == 0 && (
                <TextFormat marginBlock={0}>
                  {t("profile.noGymGroups")}
                </TextFormat>
              )}
            </sc.StyledInnerContainer>
          </>
        )}
        {activeTab === 1 && <NotificationTab />}
        {activeTab === 2 && (
          <sc.StyledTabContainer>
            <PostingTab />
          </sc.StyledTabContainer>
        )}
      </sc.StyledWhiteContainer>
    </>
  );
};
