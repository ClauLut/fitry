import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { FriendComponent } from "@monorepo/common/components/base/friendComponent/FriendComponent";
import { Post } from "@monorepo/common/components/base/post/Post";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { ButtonStateType } from "@monorepo/common/components/base/primaryButton/PrimaryButtonType";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import { Tabset } from "@monorepo/common/components/base/tabset/Tabset";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import {
  GymgroupRequestType,
  GymgroupRequestTypeInsert,
  GymGroupType,
  NotificationTypeInsert,
  PostingType,
} from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { Colors } from "@monorepo/common/util/Colors";
import { blobToBase64, isInViewport } from "@monorepo/common/util/Helpers";
import { useIntersectionObserver } from "@monorepo/common/util/hooks/intialScrolling/useIntersectionObserver";
import { useLoadPostingItems } from "@monorepo/common/util/hooks/intialScrolling/useLoadPostingItems";
import { useCommunityDatabase } from "@monorepo/common/util/hooks/useCommunityDatabase";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { View } from "@monorepo/common/components/essentials/view/View";
import * as sc from "./PublicGymProfile.sc";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export const PublicGymProfile: React.FunctionComponent = () => {
  const routerState = useRouterState();
  const [gymGroupData, setGymGroup] = React.useState<GymGroupType>();
  //const [postings, setPostings] = React.useState<Array<PostingType>>();
  const [members, setMembers] = React.useState<Array<GymgroupRequestType>>();
  const [gymGroupRequest, setGymGroupRequest] =
    React.useState<GymgroupRequestType>();
  const client = useClient();
  const { t } = useTranslation();
  const { fetchProfileImage } = useProfileDatabase();
  const { getGymGroupMembers, fetchPostingsById, getGymGroupPostingIds } =
    useCommunityDatabase();
  const { user } = React.useContext(RouterContext);
  const [buttonText, setButtonText] = useState<string>(
    t("profile.publicGymgroupProfile.request") ?? "Request"
  );
  const [buttonDisabled, setButtonDisabled] =
    useState<ButtonStateType>("primary");
  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderGymGroup
  );
  const { useUrlParams } = useNavigator();
  const { id } = useUrlParams();

  const {
    isLoading,
    fetchData,
    items: postings,
    error,
    hasItems,
    setItems,
  } = useLoadPostingItems(
    undefined,
    gymGroupData?.id ? [gymGroupData?.id] : [],
    10
  );
  const observerTarget = React.useRef(null);
  useIntersectionObserver(observerTarget, fetchData);
  const [postingBadge, setPostingBadge] = React.useState<number>();

  const tabMembers = t("profile.publicGymgroupProfile.tabMembers") ?? "Members";
  const tabPostings = t("profile.tabPostings") ?? "Postings";
  const tabs = [{ name: tabPostings }, { name: tabMembers }];
  const [activeTab, setActiveTab] = React.useState<number>(0);
  const [noPostings, setNoPostings] = React.useState<boolean>(false);

  const handleBadgeClick = () => {
    setPostingBadge(undefined);
    fetchData(0, postings.length);
    let topView = document.getElementById("top-view");
    if (topView) {
      topView.scrollIntoView({ behavior: "smooth" });
    }
  };

  async function getPublicGymgroup() {
    if (id && id != ":id") {
      const { data, error } = await client
        .from("user")
        .select("user_uid")
        .eq("username", id);

      if (data && data[0]) {
        const { data: gymGroupData, error } = await client
          .from("gymgroup")
          .select("*")
          .eq("creator_uid", data[0].user_uid);
        if (gymGroupData && gymGroupData.length > 0) {
          setGymGroup(gymGroupData[0]);
        }
      }
    } else if (routerState != null) {
      //@ts-ignore
      const userPublic_id = routerState.userPublic_id;
      const { data, error } = await client
        .from("gymgroup")
        .select("*")
        .eq("creator_uid", userPublic_id);

      if (data) {
        setGymGroup(data[0]);
      }
    }
  }

  React.useEffect(() => {
    fetchData();
  }, [gymGroupData]);

  useEffect(() => {
    if (gymGroupData) {
      client
        .from("gymgroup")
        .select("picture_url")
        .eq("id", gymGroupData.id)
        .then((userRes) => {
          if (userRes.data && userRes.data.length > 0) {
            const currentUser = userRes.data[0];
            /* setUserName(currentUser.username); */
            //TODO: set gymgroup picture of gymgroup table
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
    }
  }, [gymGroupData]);

  useEffect(() => {
    getRequestStatus();
  }, [buttonText, buttonDisabled]);

  useEffect(() => {
    if (gymGroupData?.id) {
      getGymGroupMembers(gymGroupData?.id).then((res) => {
        if (res.data && res.data.length > 0) {
          setMembers(res.data);
        }
      });

      /*getGymGroupPostingIds(gymGroupData?.id, true).then(
        (postingReceiverRes) => {
          if (postingReceiverRes.data && postingReceiverRes.data.length > 0) {
            const postingIds = postingReceiverRes.data.map(
              (item) => item.posting_id
            );
            client
              .from("posting_receiver_posting")
              .select("*")
              .eq("receiver_gymgroup_id", gymGroupData?.id)
              .filter("posting_id", "in", `(${postingIds})`)
              .eq("hide_in_gymgroup", false)
              .order("created_at", { ascending: false })
              .then((res) => {
                if (res.data && res.data.length > 0) {
                  setPostings(res.data);
                } else {
                  setNoPostings(true);
                }
              });
          } else {
            setNoPostings(true);
          }
        }
      );*/
    }
  }, [gymGroupData]);

  const updateButtons = (req: GymgroupRequestType) => {
    setGymGroupRequest(req);
    if (req.status_id == 1) {
      setButtonDisabled("disabled");
      setButtonText(t("profile.publicGymgroupProfile.pending") ?? "Pending");
    } else if (req.status_id == 2) {
      // Accepted
      setButtonDisabled("primary");
      setButtonText(t("profile.publicGymgroupProfile.leave") ?? "Leave");
    } else if (req.status_id == 3) {
      //declined
      setButtonDisabled("disabled");
      setButtonText(t("profile.publicGymgroupProfile.request") ?? "Request");
    }
  };

  async function getRequestStatus() {
    const { data, error } = await client
      .from("gymgroup_request")
      .select("*")
      .eq("user_id", user?.user_uid);
    if (data && data.length > 0) {
      updateButtons(data[0]);
    }
  }

  async function handleButtonConnect() {
    setButtonDisabled("disabled");
    if (user?.user_uid) {
      if (gymGroupRequest?.status_id == 2) {
        client
          .from("notification")
          .delete()
          .eq("notification_id", gymGroupRequest.notification_id)
          .select("*")
          .then((res) => {
            if (res.error) {
              console.error(res.error, "ERROR leave gymgroup");
            } else if (res.data) {
              setButtonDisabled("primary");
              setGymGroupRequest(undefined);
              setButtonText(
                t("profile.publicGymgroupProfile.request") ?? "Request"
              );
            }
          });
      } else if (!gymGroupRequest) {
        const newNotification: NotificationTypeInsert = {
          receiver_user_id: gymGroupData?.creator_uid,
          sender_user_id: user?.user_uid,
          notification_type_id: 4,
          created_at: new Date().toISOString(),
        };

        client
          .from("notification")
          .insert([newNotification])
          .select("*")
          .then((insertRes) => {
            if (insertRes.data) {
              const notificationData = insertRes.data[0];
              const newRequest: GymgroupRequestTypeInsert = {
                // This has to be the gymgroup_id
                gymgroup_id: gymGroupData?.id,
                status_id: 1,
                created_at: new Date().toISOString(),
                notification_id: notificationData.notification_id,
                user_id: user?.user_uid,
              };
              client
                .from("gymgroup_request")
                .insert([newRequest])
                .then((gymgroupReqRes) => {
                  if (gymgroupReqRes.data) {
                    setButtonText(
                      t("profile.publicGymgroupProfile.requestSent") ??
                        "Request Sent"
                    );
                  } else {
                    console.error(insertRes.error);
                  }
                });
            } else {
              console.error(insertRes.error);
            }
          });
      }
    }
  }

  useEffect(() => {
    if (id || routerState) {
      getPublicGymgroup();
    }
  }, [routerState, id]);

  useEffect(() => {
    const connectionSubscription = client
      .channel("gymgroup_request")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "gymgroup_request" },
        (payload) => {
          if (
            payload.eventType === "INSERT" ||
            payload.eventType === "UPDATE"
          ) {
            if (payload.new.user_id == user?.user_uid) {
              updateButtons(payload.new as GymgroupRequestType);
            }
          } else if (payload.eventType === "DELETE") {
            if (
              payload.old.gymgroup_request_id ==
              gymGroupRequest?.gymgroup_request_id
            ) {
              setButtonDisabled("primary");
              setGymGroupRequest(undefined);
              setButtonText(
                t("profile.publicGymgroupProfile.request") ?? "Request"
              );
            }
          }
        }
      )
      .subscribe();

    const postingsSubscription = client
      .channel("posting_receiver_gymgroup")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "posting_receiver" },
        (payload) => {
          if (payload.eventType === "UPDATE") {
            if (payload.new.receiver_gymgroup_id == gymGroupData?.id) {
              fetchData();
            }
          } else if (payload.eventType === "INSERT") {
            if (payload.new.receiver_gymgroup_id == gymGroupData?.id) {
              let elements = document.getElementById("top-view")?.children;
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
            if (
              postings.find((id) => id.posting_id == payload.old.posting_id)
            ) {
              setItems({ action: "remove", content: payload.old.posting_id });
            }
          }
        }
      )
      .subscribe();

    return () => {
      connectionSubscription.unsubscribe();
      postingsSubscription.unsubscribe();
    };
  }, [user, gymGroupRequest, postings, gymGroupData, postingBadge]);

  return (
    <sc.StyledRootContainer>
      <sc.StyledColorContainer>
        <CancelButton bgColorButton={"Yellow500"} useBackText />
        <sc.StyledHeaderContainer>
          <sc.StyledProfileImageContainer>
            <ProfileImage
              src={profileImage}
              size={"md"}
              alt={"Profile Picture"}
              label={"GymGroup"}
            />
          </sc.StyledProfileImageContainer>
        </sc.StyledHeaderContainer>
      </sc.StyledColorContainer>
      <sc.StyledWhiteContainer>
        <sc.StyledWhiteTextContainer>
          <sc.StyledTextContainer>
            <TextFormat type={"body1Bold"} marginBlock={0}>
              {gymGroupData?.gym_company_name}
            </TextFormat>
            {gymGroupData?.city && (
              <sc.StyledLocationText>
                <Icon size={"xs"} type={"location"}></Icon>

                <TextFormat type={"smallBold"} marginBlock={0}>
                  {gymGroupData?.city}
                </TextFormat>
              </sc.StyledLocationText>
            )}
            <TextFormat type={"smallRegular"} marginBlock={0}>
              {gymGroupData?.website_link}
            </TextFormat>
          </sc.StyledTextContainer>
          <sc.StyledInfoTextContainer>
            <TextFormat type={"subheading1Light"} marginBlock={0}>
              {gymGroupData?.info}
            </TextFormat>
          </sc.StyledInfoTextContainer>
          {user?.user_uid && (
            <PrimaryButton
              text={buttonText}
              type={buttonDisabled}
              size={"sm"}
              theme={"yellow"}
              onClick={handleButtonConnect}
              disabled={buttonDisabled == "disabled" ? true : false}
            />
          )}
        </sc.StyledWhiteTextContainer>
      </sc.StyledWhiteContainer>
      <sc.StyledContentContainer>
        {gymGroupRequest?.status_id == 2 ? (
          <>
            <sc.StyledTabsetContainer id="top-view">
              <Tabset
                tabs={tabs}
                active={activeTab}
                setActiveTab={setActiveTab}
                color={Colors.Yellow500}
                textColor={Colors.Grey500}
              />
            </sc.StyledTabsetContainer>
            {activeTab === 0 && (
              <>
                {postingBadge && (
                  <sc.BadgeContainer onClick={handleBadgeClick}>
                    <sc.StyledBadge
                      text={
                        postingBadge == 1
                          ? `${1} ${t("community.newPosting")}`
                          : `${postingBadge} ${t("community.newPostings")}`
                      }
                      type={"green"}
                    />
                  </sc.BadgeContainer>
                )}
                {noPostings && (
                  <TextFormat type="body1Light">
                    {t("profile.publicGymgroupProfile.noPostings")}
                  </TextFormat>
                )}
                <sc.PostingsContainer>
                  {postings?.map((posting, index) => {
                    return (
                      <Post
                        isOwnPost={
                          posting.creator_id != null
                            ? posting.creator_id[0] == user?.user_uid
                              ? true
                              : false
                            : false
                        }
                        key={posting.posting_id}
                        disabled={true}
                        posting={{
                          posting_id: posting.posting_id ?? 0,
                          type_id:
                            posting.posting_type_id != null
                              ? posting.posting_type_id[0]
                              : 1,
                          timestamp: new Date(
                            posting.created_at ? posting.created_at[0] : ""
                          ),
                          creatorId: posting.creator_id
                            ? posting.creator_id[0]
                            : "",
                          title: posting.title ? posting.title[0] : "",
                          text: posting.text_content
                            ? posting.text_content[0]
                            : "",
                          image1: posting.image1_url
                            ? posting.image1_url[0]
                            : undefined,
                          image2: posting.image2_url
                            ? posting.image2_url[0]
                            : undefined,
                          applause: 0,
                        }}
                        editMode={true}
                      />
                    );
                  })}
                </sc.PostingsContainer>
                {isLoading && <Loading />}
                {hasItems ? (
                  <View ref={observerTarget}>
                    <TextFormat>
                      {t("main.loadingMessages.loadMore")}
                    </TextFormat>
                  </View>
                ) : (
                  <TextFormat>{t("community.noMorePosts")}</TextFormat>
                )}
              </>
            )}
            {activeTab === 1 && (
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
            )}
          </>
        ) : (
          <TextFormat type="body1Light">
            {t("profile.publicGymgroupProfile.noMember")}
          </TextFormat>
        )}
      </sc.StyledContentContainer>
    </sc.StyledRootContainer>
  );
};
