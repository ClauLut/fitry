import { RouterContext } from "@monorepo/common/router/RouteContainer";
import React from "react";
import { ProfileScreeFitFriend } from "./profileScreenFitFriend/ProfileScreenFitFriend";
import { ProfileScreenGymGroup } from "./profileScreenGymGroup/ProfileScreenGymGroup";

export const ProfileScreen: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);

  return (
    <>
      {user?.role == "gymgroup_owner" && (
        <>
          <ProfileScreenGymGroup />
        </>
      )}
      {(user?.role == "fitfriend" || user?.role == "admin") && (
        <ProfileScreeFitFriend />
      )}
    </>
  );
};
