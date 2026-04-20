import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { Post } from "@monorepo/common/components/base/post/Post";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { View } from "@monorepo/common/components/essentials/view/View";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import React, { FunctionComponent, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import styled from "styled-components";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { blobToBase64, isInViewport } from "@monorepo/common/util/Helpers";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadPostingItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadPostingItems";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { TRAINING_CREATE_CONTAINER } from "@monorepo/common/util/Styles";
import {
  ActionButton,
  ActionMenuItem,
} from "@monorepo/common/components/base/actionButton/ActionButton";
import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import { IconButton } from "@monorepo/common/components/base/iconButton/IconButton";

type StyledDivProps = {
  bgColor: boolean;
};

const StyledDiv = styled(View)<StyledDivProps>`
  font-weight: bold;
  ${TRAINING_CREATE_CONTAINER}
`;

const ButtonContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
`;

const StyledBadge = styled(Badge)`
  position: fixed;
  z-index: 500;
  transform: translateY(20px);
  transition: transform 1s ease-in;
`;

const StyledHeaderContainer = styled(View)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
`;

const ActiveUserContainer = styled(View)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  width: fit-content;
  cursor: pointer;
`;

const BadgeContainer = styled(View)`
  display: flex;
  justify-content: center;
`;

const ActiveUsersContainer = styled(View)`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  gap: 10px;
  width: 100%;
  overflow-x: scroll;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  ::-webkit-scrollbar {
    display: none;
  }
`;
const ContentContainer = styled(View)`
  border-top: 1px solid black;
`;

const PostingContentContainer = styled(View)`
  margin-top: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
`;

type FitFriends = {
  id: string;
  profileImage?: string;
  username: string;
};

export type PostingIdType = {
  id: number;
  isGymGroup: boolean;
  gymgroupId?: number;
};

export const CommunityScreen: FunctionComponent = () => {
  const client = useClient();
  const [gymGroupIds, setGymGroupIds] = React.useState<Array<number>>([]);
  const { user } = React.useContext(RouterContext);

  const { isLoading, fetchData, items, error, hasItems, setItems } =
    useLoadPostingItems(user?.user_uid ?? "", gymGroupIds, 10);
  const observerTarget = React.useRef(null);
  useIntersectionObserver(observerTarget, fetchData);

  React.useEffect(() => {
    fetchData(0);
  }, [gymGroupIds]);

  const { t } = useTranslation();
  const [activeUserData, setActiveUserData] =
    React.useState<Array<FitFriends>>();
  const { getFriendConnections, getGymGroups } = useCommunityDatabase();

  const { fetchProfileImage } = useProfileDatabase();
  const { navigateWithUrlParams } = useNavigator();
  const navigator = useNavigator();
  const [fitFriendIds, setFitFriendIds] = React.useState<Array<string>>();
  const [postingBadge, setPostingBadge] = React.useState<number>();

  const handleBadgeClick = () => {
    setPostingBadge(undefined);
    fetchData(0, items.length);
    let elements = document.getElementById("posting-card-container")?.children;
    if (elements && elements?.length > 0) {
      elements[0].scrollIntoView({ behavior: "smooth" });
    }
  };

  function fetchActiveUsers() {
    if (fitFriendIds) {
      client
        .from("active_user_view")
        .select("*")
        .filter("user_id", "in", `(${fitFriendIds})`)
        .then(async (userRes) => {
          if (userRes.data && userRes.data.length > 0) {
            const fitFriendData: Array<FitFriends> = [];

            for (const currentUser of userRes.data) {
              if (
                !fitFriendData.find(
                  (fitFriend) => currentUser.username == fitFriend.username
                )
              ) {
                if (currentUser.picture_url != null) {
                  let imageUrl;
                  const imageRes = await fetchProfileImage(
                    currentUser.picture_url
                  );
                  if (imageRes.data) {
                    const blobRes = await blobToBase64(imageRes.data);
                    if (typeof blobRes == "string") {
                      imageUrl = blobRes;
                    }
                  }

                  fitFriendData.push({
                    id: currentUser.user_id,
                    username: currentUser.username,
                    profileImage: imageUrl,
                  });
                } else {
                  fitFriendData.push({
                    id: currentUser.user_id,
                    username: currentUser.username,
                    profileImage: undefined,
                  });
                }
              }
            }

            setActiveUserData(fitFriendData);
          } else {
            setActiveUserData([]);
          }
        });
    }
  }

  useEffect(() => {
    if (user?.user_uid) {
      if (user.role == "gymgroup_owner") {
        client
          .from("gymgroup")
          .select("id")
          .eq("creator_uid", user.user_uid)
          .then((res) => {
            if (res.data && res.data.length > 0) {
              setGymGroupIds([res.data[0].id]);
            }
          });
      } else {
        const friendIds: Array<string> = [];
        getFriendConnections(user?.user_uid).then((res) => {
          if (res.data) {
            res.data.forEach((friendConnection) => {
              if (friendConnection.received_user_id == user.user_uid) {
                friendIds.push(friendConnection.requested_user_id);
              } else {
                friendIds.push(friendConnection.received_user_id);
              }
            });
            setFitFriendIds(friendIds);
            fetchActiveUsers();
          }
        });

        getGymGroups(user.user_uid).then((res) => {
          if (res && res.length > 0) {
            const ids: Array<number> = [];
            res.forEach((gymGroupObject: { id: number; name: string }) => {
              ids.push(gymGroupObject.id);
            });
            setGymGroupIds(ids);
          }
        });
      }
    }
  }, []);

  useEffect(() => {
    fetchActiveUsers();
  }, [fitFriendIds]);

  useEffect(() => {
    const channelsSubscription = client
      .channel("workout_tracking")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "workout_tracking",
        },
        (payload) => {
          if (
            payload.eventType === "UPDATE" ||
            payload.eventType === "INSERT"
          ) {
            if (payload.new.user_uid != null) {
              if (fitFriendIds?.find((id) => id == payload.new.user_uid)) {
                fetchActiveUsers();
              }
            } else {
              fetchActiveUsers();
            }
          }
        }
      )
      .subscribe();

    const postingsSubscription = client
      .channel("aggregated_posting_receiver_postings")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "posting_receiver" },
        (payload) => {
          if (payload.eventType === "UPDATE") {
            if (
              payload.new.receiver_fitfriend_id == user?.user_uid ||
              gymGroupIds?.find((id) => id == payload.new.receiver_gymgroup_id)
            ) {
              fetchData();
            }
          } else if (payload.eventType === "INSERT") {
            if (
              payload.new.receiver_fitfriend_id == user?.user_uid ||
              gymGroupIds?.find((id) => id == payload.new.receiver_gymgroup_id)
            ) {
              let elements = document.getElementById(
                "posting-card-container"
              )?.children;
              if (elements && elements?.length > 0) {
                if (isInViewport(elements[0] as HTMLElement)) {
                  fetchData(0);
                } else {
                  setPostingBadge(postingBadge ? postingBadge + 1 : 1);
                }
              } else {
                fetchData(0);
              }
            }
          } else if (payload.eventType === "DELETE") {
            if (items.find((id) => id.posting_id == payload.old.posting_id)) {
              setItems({ action: "remove", content: payload.old.posting_id });
            }
          }
        }
      )
      .subscribe();

    return () => {
      channelsSubscription.unsubscribe();
      postingsSubscription.unsubscribe();
    };
  }, [fitFriendIds, gymGroupIds, items, postingBadge]);

  const actionMenuItems: Array<ActionMenuItem> = [
    {
      label: t("community.createNewPost.postPhoto"),
      linkProps: {
        linkTo: "CreateNewPostPhoto",
      },
    },
    {
      label: t("community.createNewPost.postBeforeAfterPhoto"),
      linkProps: {
        linkTo: "CreateNewPostBeforeAfter",
      },
    },
    {
      label: t("community.createNewPost.postStatus"),
      linkProps: {
        linkTo: "CreateNewPostStatus",
      },
    },
  ];

  return (
    <StyledDiv bgColor={true}>
      {postingBadge && (
        <BadgeContainer onClick={handleBadgeClick}>
          <StyledBadge
            text={
              postingBadge == 1
                ? `${1} ${t("community.newPosting")}`
                : `${postingBadge} ${t("community.newPostings")}`
            }
            type={"yellow"}
          />
        </BadgeContainer>
      )}
      <StyledHeaderContainer>
        <TextFormat type={"title"}>{t("community.feed") ?? "Feed"}</TextFormat>
        <ButtonContainer>
          <ActionButton
            type={"primary"}
            bgColorIcon={"Yellow300"}
            numOptions={3}
            options={actionMenuItems}
            icon={"addWhite"}
          />
          <IconButton
            icon={"friends"}
            size={"base"}
            type={"secondary"}
            onClick={() => navigator.navigate("ConnectionSearch")}
          />
        </ButtonContainer>
      </StyledHeaderContainer>

      <ContentContainer>
        {activeUserData && activeUserData.length > 0 && (
          <>
            <TextFormat type={"body1Regular"}>
              {t("community.currentlyWorkingOut") ?? "currently working out:"}
            </TextFormat>
            <ActiveUsersContainer>
              {activeUserData.map((activeUser) => {
                return (
                  <ActiveUserContainer
                    key={activeUser.id + activeUser.username}
                    onClick={() =>
                      navigateWithUrlParams(
                        "PublicProfile",
                        activeUser.username,
                        {
                          userPublic_id: activeUser.id,
                        }
                      )
                    }
                  >
                    <ProfileImage
                      src={
                        activeUser.profileImage ??
                        ImageDefinitions.placeholderFitFriend
                      }
                      size={"sm"}
                      alt={activeUser.username + "-" + "profile-image"}
                      active
                      bgColor={"Yellow500"}
                    />
                    <TextFormat type="fullName">
                      {activeUser.username}
                    </TextFormat>
                  </ActiveUserContainer>
                );
              })}
            </ActiveUsersContainer>
          </>
        )}
        <PostingContentContainer id="posting-card-container">
          {items && items.length > 0 ? (
            items.map((post) => {
              let foundGymGroup: number | undefined = undefined;
              gymGroupIds.forEach((id) => {
                if (
                  post.receiver_gymgroup_ids?.find(
                    (currentId: number) => currentId == id
                  )
                ) {
                  foundGymGroup = id;
                  return;
                }
              });
              return (
                <Post
                  key={post.posting_id}
                  posting={{
                    posting_id: post.posting_id ?? 0,
                    type_id: post.posting_type_id ? post.posting_type_id[0] : 1,
                    timestamp: new Date(
                      post.created_at ? post.created_at[0] : ""
                    ),
                    creatorId: post.creator_id ? post.creator_id[0] : "",
                    title: post.title ? post.title[0] : "",
                    text: post.text_content ? post.text_content[0] : "",
                    image1: post.image1_url ? post.image1_url[0] : undefined,
                    image2: post.image2_url ? post.image2_url[0] : undefined,
                    applause: 0,
                  }}
                  gymGroupIds={foundGymGroup ? [foundGymGroup] : undefined}
                  isOwnPost={
                    post.creator_id
                      ? post.creator_id[0] == user?.user_uid
                      : false
                  }
                />
              );
            })
          ) : (
            <TextFormat type="body1Light">
              {t("community.noPostsInCommunity")}
            </TextFormat>
          )}
          {isLoading && <Loading />}
          {hasItems ? (
            <View ref={observerTarget}>
              <TextFormat>{t("main.loadingMessages.loadMore")}</TextFormat>
            </View>
          ) : (
            <TextFormat>{t("community.noMorePosts")}</TextFormat>
          )}
        </PostingContentContainer>
      </ContentContainer>
    </StyledDiv>
  );
};
