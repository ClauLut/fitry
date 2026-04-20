import { Badge } from "@monorepo/common/components/base/badge/Badge";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { ButtonStateType } from "@monorepo/common/components/base/primaryButton/PrimaryButtonType";
import { ProfileImage } from "@monorepo/common/components/base/profileImage/ProfileImage";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import {
  FriendRequestType,
  FriendRequestTypeInsert,
  NotificationTypeInsert,
  PostingReceiverTypeInsert,
  UserSettingType,
  UserType,
} from "@monorepo/common/database/DataTypes";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { useRouterState } from "@monorepo/common/util/hooks/useRouterState";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import * as sc from "./PublicProfile.sc";

export const PublicProfile: React.FunctionComponent = () => {
  //@ts-ignore
  const { fetchProfileImage, fetchUserSettingData } = useProfileDatabase();
  const routerState = useRouterState();
  const { useUrlParams } = useNavigator();
  const { id } = useUrlParams();
  const [showCountry, setShowCountry] = React.useState<boolean>(false);
  const [showCity, setShowCity] = React.useState<boolean>(false);
  const [showBithdate, setShowBithdate] = React.useState<boolean>(false);
  const [showGender, setShowGender] = React.useState<boolean>(false);
  const [friendRequest, setFriendRequest] =
    React.useState<FriendRequestTypeInsert>();
  const [userdata, setuserdata] = React.useState<UserType>();
  const [userTags, setUserTags] = React.useState<Array<string>>();
  const client = useClient();
  const { t } = useTranslation();
  const { user } = React.useContext(RouterContext);
  const [buttonText, setButtonText] = useState<string>(
    t("profile.publicProfile.connect") ?? "Connect"
  );
  const [buttonDisabled, setButtonDisabled] =
    useState<ButtonStateType>("primary");
  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderFitFriend
  );

  function calculateAge(dateOfBirth?: string | null): number | undefined {
    if (!dateOfBirth) {
      return undefined;
    }

    const birthDate = new Date(dateOfBirth);
    const now = new Date();
    let age = now.getFullYear() - birthDate.getFullYear();
    const months = now.getMonth() - birthDate.getMonth();
    if (months < 0 || (months === 0 && now.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  async function getPublicUser() {
    if (id && id != ":id") {
      const { data, error } = await client
        .from("user")
        .select("*")
        .eq("username", id);

      if (data) {
        setuserdata(data[0]);
      }
    } else if (routerState != null) {
      //@ts-ignore
      const userPublic_id = routerState?.userPublic_id;
      const { data, error } = await client
        .from("user")
        .select("*")
        .eq("user_uid", userPublic_id);

      if (data) {
        setuserdata(data[0]);
      }
    }
  }

  // fetch public profile data
  useEffect(() => {
    // fetch user settings
    if (userdata) {
      fetchUserSettingData(userdata.user_uid).then((res) => {
        if (res.data) {
          const resUserSettingData: UserSettingType = res.data[0];
          setShowCountry(resUserSettingData.show_country ?? false);
          setShowCity(resUserSettingData.show_city ?? false);
          setShowBithdate(resUserSettingData.show_birth_data ?? false);
          setShowGender(resUserSettingData.show_gender ?? false);
        } else {
          console.warn("Sorry! Something went wrong. ");
        }
      });

      client
        .from("tag_user")
        .select("tag_id")
        .eq("user_id", userdata.user_uid)
        .then((usertagRes) => {
          if (usertagRes.data && usertagRes.data.length > 0) {
            const userTagIds = usertagRes.data
              .map((tag) => tag.tag_id)
              .join(",");
            client
              .from("tag")
              .select("tag_name")
              .filter("tag_id", "in", `(${userTagIds})`)
              .then((tagRes) => {
                if (tagRes.data && tagRes.data.length > 0) {
                  setUserTags(tagRes.data.map((tag) => tag.tag_name));
                }
              });
          }
        });
    }
  }, [userdata, id]);

  useEffect(() => {
    if (userdata) {
      /* setUserName(currentUser.username); */
      if (userdata.picture_url != null) {
        fetchProfileImage(userdata.picture_url).then((pictureRes) => {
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
  }, [userdata, id]);

  useEffect(() => {
    const connectionSubscription = client
      .channel("friend_request")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "friend_request" },
        (payload) => {
          if (
            payload.eventType === "INSERT" ||
            payload.eventType === "UPDATE"
          ) {
            if (
              (payload.new.requested_user_id == user?.user_uid &&
                payload.new.received_user_id == userdata?.user_uid) ||
              (payload.new.received_user_id == user?.user_uid &&
                payload.new.requested_user_id == userdata?.user_uid)
            ) {
              setFriendRequest(payload.new as FriendRequestType);
              updateButtons(payload.new as FriendRequestType);
            }
          } else if (payload.eventType === "DELETE") {
            if (
              payload.old.friend_requestid == friendRequest?.friend_requestid
            ) {
              setFriendRequest(undefined);
              setButtonDisabled("primary");
              setButtonText(t("profile.publicProfile.connect") ?? "Connect");
            }
          }
        }
      )
      .subscribe();

    return () => {
      connectionSubscription.unsubscribe();
    };
  }, [user, userdata, friendRequest]);

  useEffect(() => {
    getRequestStatus();
  }, [userdata]);

  async function getRequestStatus() {
    const { data, error } = await client
      .from("friend_request")
      .select("*")
      .or(
        `requested_user_id.eq.${user?.user_uid},received_user_id.eq.${user?.user_uid}`
      )
      .order("created_at", { ascending: false });

    if (data && data.length > 0) {
      const findPublicProfile = data.find(
        (request) =>
          request.received_user_id == userdata?.user_uid ||
          request.requested_user_id == userdata?.user_uid
      );
      if (findPublicProfile) {
        updateButtons(findPublicProfile);
      }
    }
  }

  const updateButtons = (friendReq: FriendRequestType) => {
    setFriendRequest(friendReq);
    if (friendReq.status_id == 1) {
      //pending
      setButtonDisabled("disabled");
      setButtonText(t("profile.publicProfile.pending") ?? "Pending");
    } else if (friendReq.status_id == 2) {
      // Accepted
      setButtonDisabled("primary");
      setButtonText(t("profile.publicProfile.connected") ?? "Remove");
    } else if (friendReq.status_id == 3) {
      //declined
      setButtonDisabled("primary");
      setButtonText(t("profile.publicProfile.connect") ?? "Connect");
    }
  };

  async function handleButtonConnect() {
    setButtonDisabled("disabled");
    if (user?.user_uid && userdata?.user_uid) {
      if (friendRequest && friendRequest.status_id == 2) {
        //already accepted --> delete friend
        client
          .from("notification")
          .delete()
          .eq("notification_id", friendRequest.notification_id)
          .select("*")
          .then((res) => {
            if (res.data) {
              client
                .from("posting_receiver_posting")
                .select("receiver_fitfriend_id,creator_id,posting_id")
                .or(
                  `and(receiver_fitfriend_id.eq.${user?.user_uid},creator_id.eq.${userdata?.user_uid}),and(receiver_fitfriend_id.eq.${userdata?.user_uid},creator_id.eq.${user?.user_uid})`
                )
                .then((postingRes) => {
                  if (postingRes.data && postingRes.data.length > 0) {
                    const postingIdsDelete = postingRes.data
                      .map((item) => item.posting_id)
                      .join(",");
                    client
                      .from("posting_receiver")
                      .delete()
                      .or(
                        `receiver_fitfriend_id.eq.${user?.user_uid},receiver_fitfriend_id.eq.${userdata?.user_uid}`
                      )
                      .filter("posting_id", "in", `(${postingIdsDelete})`)
                      .then((res) => {
                        console.warn(res);
                        setFriendRequest(undefined);
                        setButtonDisabled("primary");
                        setButtonText(
                          t("profile.publicProfile.connect") ?? "Connect"
                        );
                      });
                  }
                  setFriendRequest(undefined);
                  setButtonDisabled("primary");
                  setButtonText(
                    t("profile.publicProfile.connect") ?? "Connect"
                  );
                });
            }
          });
      } else {
        //declined or not existing friend request
        const newNotification: NotificationTypeInsert = {
          receiver_user_id: userdata?.user_uid,
          sender_user_id: user?.user_uid,
          notification_type_id: 5,
          created_at: new Date().toISOString(),
        };

        client
          .from("notification")
          .insert([newNotification])
          .select("*")
          .then((insertRes) => {
            if (insertRes.data) {
              const notificationData = insertRes.data[0];
              const newRequest: FriendRequestTypeInsert = {
                requested_user_id: user?.user_uid,
                received_user_id: userdata?.user_uid,
                status_id: 1,
                created_at: new Date().toISOString(),
                notification_id: notificationData.notification_id,
              };
              client
                .from("friend_request")
                .insert([newRequest])
                .select("*")
                .then((friendReqRes) => {
                  if (friendReqRes.data) {
                    setButtonText(
                      t("profile.publicProfile.requestSent") ?? "Request Sent"
                    );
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
    getPublicUser();
  }, []);

  return (
    <sc.StyledRootContainer>
      <sc.StyledColorContainer>
        <CancelButton bgColorButton={"Yellow100"} useBackText />
        <sc.StyledHeaderContainer>
          <sc.StyledProfileImageContainer>
            <ProfileImage
              src={profileImage}
              size={"md"}
              alt={"Profile Picture"}
              label={
                userdata?.role == "gymgroup_owner" ? "gymgroup" : "fitfriend"
              }
            />
          </sc.StyledProfileImageContainer>
        </sc.StyledHeaderContainer>
      </sc.StyledColorContainer>
      <sc.StyledWhiteContainer>
        <sc.StyledTextContainer>
          <TextFormat type={"body1Bold"} marginBlock={0}>
            {userdata?.firstname} {userdata?.lastname}
          </TextFormat>
          <TextFormat type={"smallBold"}>@{userdata?.username}</TextFormat>
          {userTags && userTags.length > 0 && (
            <sc.TagContainer>
              {userTags?.map((userTag) => (
                <Badge text={userTag} type={"yellow"} />
              ))}
            </sc.TagContainer>
          )}
          <sc.StyledInfoTextContainer>
            {showCountry && userdata?.country && (
              <TextFormat type={"subheading1Light"} marginBlock={0}>
                {userdata?.country}
              </TextFormat>
            )}
            {showCity && userdata?.city && (
              <TextFormat type={"subheading1Light"} marginBlock={0}>
                {showCountry ? ` | ${userdata?.city}` : userdata?.city}
              </TextFormat>
            )}
            {showGender && userdata?.gender && (
              <TextFormat type={"subheading1Light"} marginBlock={0}>
                {showCountry || showCity
                  ? ` | ${userdata?.gender}`
                  : userdata?.gender}
              </TextFormat>
            )}
            {showBithdate && userdata?.birth_date && (
              <TextFormat type={"subheading1Light"} marginBlock={0}>
                {showCountry || showCity || showGender
                  ? ` | ${calculateAge(userdata?.birth_date)}`
                  : calculateAge(userdata?.birth_date)}
              </TextFormat>
            )}
          </sc.StyledInfoTextContainer>
        </sc.StyledTextContainer>
        <sc.StyledWhiteTextContainer>
          {userdata?.role != "gymgroup_owner" &&
            user?.role != "gymgroup_owner" &&
            user?.user_uid != undefined && (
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
    </sc.StyledRootContainer>
  );
};
