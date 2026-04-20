import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { PostingType } from "@monorepo/common/util/Types";
import * as React from "react";
import { useClient } from "react-supabase";
import { Themes } from "../../../util/Colors";
import { useCommunityDatabase } from "../../../util/hooks/useCommunityDatabase";
import { FormPhoto } from "./FormPhoto";
import { FormStatus } from "./FormStatus";
import { FormBeforeAfter } from "./FormBeforeAfter";
import { GymGroupBadgeType } from "./ReceiverCheckbox";

export type CreateNewPostingProps = {
  type: PostingType;
};
export const CreateNewPost: React.FunctionComponent<CreateNewPostingProps> = ({
  type,
}: CreateNewPostingProps) => {
  const { user } = React.useContext(RouterContext);
  const client = useClient();
  const { getFriendConnections } = useCommunityDatabase();
  const [availableGymGroups, setAvailableGymGroups] = React.useState<
    GymGroupBadgeType[]
  >([]);
  const [fitFriends, setFitFriends] = React.useState<string[]>([]);
  const theme: Themes = "yellow";

  const getGymGroups = async () => {
    if (user?.role == "gymgroup_owner") {
      const { data, error } = await client
        .from("gymgroup")
        .select("name, id")
        .eq("creator_uid", user.user_uid);
      return data ?? [];
    } else {
      const { data, error } = await client
        .from("gymgroup_request")
        .select("*")
        .eq("user_id", user?.user_uid)
        .eq("status_id", 2);
      if (data) {
        const gymGroupIds = data
          .map((request) => request.gymgroup_id)
          .join(",");
        const { data: gymgroups, error: gymGroupsError } = await client
          .from("gymgroup")
          .select("name, id")
          .filter("id", "in", `(${gymGroupIds})`);
        return gymgroups ?? [];
      } else {
        return [];
      }
    }
  };

  const getFitFriends = async () => {
    if (user?.user_uid) {
      getFriendConnections(user?.user_uid).then((res) => {
        if (res.data) {
          const user_uids = res.data.map((item) =>
            user?.user_uid == item.requested_user_id
              ? item.received_user_id
              : item.requested_user_id
          );
          setFitFriends(user_uids);
        }
      });
    }
  };

  React.useEffect(() => {
    getGymGroups().then((res) => {
      const newGymGroups = res.map((gymgroup: GymGroupBadgeType) => {
        return { name: gymgroup.name, id: gymgroup.id };
      });
      setAvailableGymGroups(newGymGroups);
    });
    getFitFriends();
  }, []);

  return (
    <>
      {type === "photo" && (
        <FormPhoto
          availableFitFriends={fitFriends}
          availableGymGroups={availableGymGroups}
          theme={theme}
        />
      )}
      {type === "status" && (
        <FormStatus
          availableFitFriends={fitFriends}
          availableGymGroups={availableGymGroups}
          theme={theme}
        />
      )}
      {type == "before_after" && (
        <FormBeforeAfter
          availableFitFriends={fitFriends}
          availableGymGroups={availableGymGroups}
          theme={theme}
        />
      )}
    </>
  );
};
