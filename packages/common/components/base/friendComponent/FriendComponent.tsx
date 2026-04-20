import * as React from "react";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./FriendComponent.sc";
import { PrimaryButton } from "../primaryButton/PrimaryButton";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { useClient } from "react-supabase";
import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { Link } from "../../essentials/link/Link";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { RouterContext } from "../../../router/RouteContainer";

export type FriendComponentProps = {
  userId: string | number;
  showButton: boolean;
  gymGroup?: boolean;
};

export const FriendComponent: React.FunctionComponent<FriendComponentProps> = (
  props: FriendComponentProps
) => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { fetchProfileImage } = useProfileDatabase();
  const [userName, setUserName] = React.useState();
  const [profileImage, setProfileImage] = React.useState<string>(
    ImageDefinitions.placeholderFitFriend
  );

  React.useEffect(() => {
    if (props.gymGroup) {
      client
        .from("gymgroup")
        .select("creator_uid,picture_url")
        .eq("id", props.userId)
        .then((userRes) => {
          if (userRes.data && userRes.data.length > 0) {
            const currentGymGroup = userRes.data[0];
            client
              .from("user")
              .select("username")
              .eq("user_uid", currentGymGroup.creator_uid)
              .then((userRes) => {
                if (userRes.data && userRes.data?.length > 0) {
                  setUserName(userRes.data[0].username);
                  if (currentGymGroup.picture_url != null) {
                    fetchProfileImage(currentGymGroup.picture_url).then(
                      (pictureRes) => {
                        if (pictureRes) {
                          if (pictureRes.data) {
                            blobToBase64(pictureRes.data).then((base64Res) => {
                              if (typeof base64Res == "string") {
                                setProfileImage(base64Res);
                              }
                            });
                          }
                        }
                      }
                    );
                  } else {
                    //placeholder picture
                    setProfileImage(`${ImageDefinitions.placeholderFitFriend}`);
                  }
                }
              });
          }
        });
    } else {
      client
        .from("user")
        .select("username,picture_url, user_uid")
        .eq("user_uid", props.userId)
        .then((userRes) => {
          if (userRes.data && userRes.data.length > 0) {
            const currentUser = userRes.data[0];
            setUserName(currentUser.username);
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
    }
  }, []);

  const linkContent = (
    <sc.StyledCardContainer>
      <sc.StyledContainer>
        <sc.StyledImageCropper size={"md"} gymGroup={props.gymGroup}>
          <sc.StyledProfileImage
            {...props}
            src={profileImage}
            alt={userName + "-profile-image"}
          />
        </sc.StyledImageCropper>
      </sc.StyledContainer>
      <TextFormat type={"inputLabel"}>@{userName}</TextFormat>
      {props.showButton && (
        <PrimaryButton
          text={"Connect"}
          type={"primary"}
          theme={"yellow"}
          size={"sm"}
        />
      )}
    </sc.StyledCardContainer>
  );

  if (props.userId == user?.user_uid) {
    return linkContent;
  } else {
    return (
      <Link
        to={props.gymGroup ? "PublicGymGroupProfile" : "PublicProfile"}
        params={{ userPublic_id: props.userId, id: userName }}
        urlParamsId={userName}
        withATag
      >
        {linkContent}
      </Link>
    );
  }
};
