import {
  UserOptionType,
  UserSearchField,
} from "@monorepo/common/components/base/form/userSearchField/UserSearchField";
import { FriendComponent } from "@monorepo/common/components/base/friendComponent/FriendComponent";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import { Tabset } from "@monorepo/common/components/base/tabset/Tabset";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import {
  GymgroupRequestType,
  GymGroupType,
  UserType,
} from "@monorepo/common/database/DataTypes";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { Colors } from "@monorepo/common/util/Colors";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";
import { NotificationTab } from "@monorepo/common/components/pages/profile/notificationTab/NotificationTab";
import { PostingTabGymgroup } from "@monorepo/common/components/pages/profile/postingTab/PostingsTabGymgroup";
import * as sc from "./ProfileScreenGymGroup.sc";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export const ProfileScreenGymGroup: React.FunctionComponent = () => {
  const client = useClient();
  const { t } = useTranslation();
  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderGymGroup
  );
  const [gymGroupData, setGymGroupData] = React.useState<GymGroupType>();
  const { getGymGroupMembers, fetchPostingsById, getGymGroupPostingIds } =
    useCommunityDatabase();
  const { fetchProfileImage } = useProfileDatabase();
  const [members, setMembers] = React.useState<Array<GymgroupRequestType>>();
  React.useState<UserOptionType>();
  const { user } = React.useContext(RouterContext);
  const tabConnections = t("profile.tabMember") ?? "Members";
  const tabNotifications = t("profile.tabNotifications") ?? "Notifications";
  const tabPostings = t("profile.tabPostings") ?? "Postings";

  const tabs = [
    { name: tabConnections },
    { name: tabNotifications },
    { name: tabPostings },
  ];
  const [activeTab, setActiveTab] = React.useState<number>(0);

  React.useEffect(() => {
    if (gymGroupData?.id) {
      getGymGroupMembers(gymGroupData?.id).then((res) => {
        if (res.data && res.data.length > 0) {
          setMembers(
            res.data.filter((member) => member.user_id != user?.user_uid)
          );
        }
      });
    }
  }, [gymGroupData]);

  useEffect(() => {
    client
      .from("gymgroup")
      .select("*")
      .eq("creator_uid", user?.user_uid)
      .then((res) => {
        if (res.data) {
          setGymGroupData(res.data[0]);
        }
      });
  }, []);

  useEffect(() => {
    client
      .from("gymgroup")
      .select("picture_url")
      .eq("creator_uid", user?.user_uid)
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
            setProfileImage(`${ImageDefinitions.placeholderGymGroup}`);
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
          />
        </sc.StyledTabsetContainer>
        {activeTab === 0 && (
          <>
            <sc.StyledInnerContainer>
              <TextFormat type={"body1Bold"} marginBlock={0}>
                {t("profile.yourMembers") ?? "Your Members"}
              </TextFormat>
              <sc.StyledConnectionsContainer>
                <>
                  {members && members?.length > 0 && (
                    <sc.StyledMembersCounter>
                      <TextFormat customColor={Colors.YellowText}>
                        {members?.length}{" "}
                        {members?.length == 1
                          ? t("profile.publicGymgroupProfile.countMember1")
                          : t("profile.publicGymgroupProfile.countMemberMore")}
                      </TextFormat>
                    </sc.StyledMembersCounter>
                  )}
                  <sc.StyledMemberContainer>
                    {members?.map((member) => {
                      if (member.user_id) {
                        return (
                          <FriendComponent
                            userId={member.user_id}
                            showButton={false}
                          />
                        );
                      }
                    })}
                  </sc.StyledMemberContainer>
                </>
              </sc.StyledConnectionsContainer>
            </sc.StyledInnerContainer>
          </>
        )}
        {activeTab === 1 && <NotificationTab />}
        {activeTab === 2 && (
          <sc.StyledTabContainer>
            {gymGroupData?.id && (
              <PostingTabGymgroup gymGroupId={gymGroupData.id} />
            )}
          </sc.StyledTabContainer>
        )}
      </sc.StyledWhiteContainer>
    </>
  );
};
