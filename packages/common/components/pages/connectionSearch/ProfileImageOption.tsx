import { blobToBase64 } from "@monorepo/common/util/Helpers";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import * as React from "react";
import { useClient } from "react-supabase";
import * as sc from "./ConnectionSearch.sc";

type ProfileImageOptionType = {
  profileImageUrl?: string;
  label: string;
  role: string;
};

export const ProfileImageOption: React.FunctionComponent<
  ProfileImageOptionType
> = ({ profileImageUrl, label, role }: ProfileImageOptionType) => {
  const client = useClient();
  const [profileImage, setProfileImage] = React.useState<string>(
    role === "gymgroup_owner"
      ? ImageDefinitions.placeholderGymGroup
      : ImageDefinitions.placeholderFitFriend
  );

  async function fetchProfileImage(filepath: string) {
    const { data: profileImageData } = await client.storage
      .from("profileimages")
      .download(`${filepath}`);
    return { data: profileImageData };
  }
  React.useEffect(() => {
    if (profileImageUrl) {
      fetchProfileImage(profileImageUrl).then((res) => {
        if (res.data) {
          blobToBase64(res.data).then((base64Res) => {
            if (typeof base64Res == "string") {
              setProfileImage(base64Res);
            }
          });
        }
      });
    }
  }, [profileImageUrl]);

  return (
    <sc.StyledImageCropper>
      <sc.StyledProfileImage
        src={profileImage}
        alt={label + "-profile-image"}
      />
    </sc.StyledImageCropper>
  );
};
