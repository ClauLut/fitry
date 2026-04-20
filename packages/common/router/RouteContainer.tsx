import React, {
  Dispatch,
  FunctionComponent,
  PropsWithChildren,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { InformationMessage } from "@monorepo/common/components/base/informationMessage/InformationMessage";
import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { GymGroupType, UserType } from "@monorepo/common/database/DataTypes";

type RouteContainerProps = PropsWithChildren<{
  protected_route?: boolean;
  groupowner_only?: boolean;
  admin_only?: boolean;
}>;

type RouterContextProps = {
  user?: UserType | null;
  setUser?: Dispatch<SetStateAction<UserType | undefined | null>>;
  gymGroup?: GymGroupType;
};

export const RouterContext = React.createContext<RouterContextProps>({});

//handles protected Routes
export const RouteContainer: FunctionComponent<RouteContainerProps> = ({
  children,
  protected_route,
  groupowner_only,
  admin_only,
}: RouteContainerProps) => {
  const [user, setUser] = useState<UserType | null | undefined>(null);
  const { i18n } = useTranslation("settings");
  const [gymGroup, setGymgroup] = useState<GymGroupType>();
  const client = useClient();

  const updateUserState = async () => {
    return client.auth.getUser().then(async (authUser) => {
      if (authUser.data.user != null) {
        const { data: user, error } = await client
          .from("user")
          .select("*")
          .eq("user_uid", authUser.data.user.id);
        let currentUser: UserType | undefined;
        if (!error) {
          setUser(user[0]);
          const language = user[0].language;
          if (language != null && language != undefined) {
            i18n.changeLanguage(language);
          }
          currentUser = user ? user[0] : undefined;
        } else {
          setUser(undefined);
          currentUser = undefined;
        }
        return {
          authenticated: authUser.data.user?.aud,
          user: currentUser,
        };
      } else {
        setUser(undefined);
        return {
          authenticated: false,
          user: undefined,
        };
      }
    });
  };

  const getGymGroupOfOwner = async (user_uid: string) => {
    let { data: gymgroups, error } = await client
      .from("gymgroup")
      .select("*")
      .eq("creator_uid", user_uid);
    return gymgroups ? gymgroups[0] : undefined;
  };

  const setUserToAuthenticated = async (user_uid: string) => {
    let response = await client
      .from("user")
      .update({ is_authenticated: true })
      .eq("user_uid", user_uid);
    return response;
  };

  const updateAuth = () => {
    updateUserState().then(({ authenticated, user }) => {
      if (
        user &&
        authenticated === "authenticated" &&
        user?.is_authenticated != true
      ) {
        setUserToAuthenticated(user.user_uid).then((response) => {
          if (!response.error) {
            setUser({ ...user, is_authenticated: true });
          }
        });
      }
    });
  };

  useEffect(() => {
    if (user) {
      if (!gymGroup && user?.role === "gymgroup_owner") {
        getGymGroupOfOwner(user.user_uid).then(
          (gymgroup: GymGroupType | undefined) => {
            setGymgroup(gymgroup);
          }
        );
      } else {
        setGymgroup(undefined);
      }
    } else if (user == null) {
      setGymgroup(undefined);
    } else {
      setGymgroup(undefined);
    }
  }, [user]);

  useEffect(() => {
    updateAuth();
    client.auth.onAuthStateChange((_event, session) => {
      updateAuth();
    });
  }, []);

  let returnComponent = <></>;

  if (user === null) {
    returnComponent = <Loading />;
  } else if (!user) {
    if (!protected_route && !admin_only && !groupowner_only) {
      returnComponent = <>{children}</>;
    } else {
      returnComponent = (
        <InformationMessage
          type="error"
          header={"no-access"}
          message={"no-access"}
          buttonTextInfo={"Login"}
          to={"SignIn"}
        />
      );
    }
  } else if (user && user.role === "gymgroup_owner") {
    if (gymGroup) {
      if (gymGroup.accepted) {
        if (!admin_only) {
          returnComponent = <>{children}</>;
        } else {
          returnComponent = (
            <InformationMessage
              type="error"
              message={"no-access"}
              header={"no-access"}
              buttonTextInfo={"Signin"}
              to={"SignIn"}
            />
          );
        }
      } else {
        if (!protected_route && !admin_only && !groupowner_only) {
          returnComponent = <>{children}</>;
        } else {
          returnComponent = (
            <InformationMessage
              header={"waiting-gymgroup-confirmation"}
              type="info"
              message={"waiting-gymgroup-confirmation"}
              buttonTextInfo={"Return to Home"}
              to={"SplashScreen"}
            />
          );
        }
      }
    }
  } else if (user && user.role === "fitfriend") {
    if (!admin_only && !groupowner_only) {
      if (user.is_authenticated != true) {
        returnComponent = (
          <InformationMessage
            header={"something-went-wrong"}
            type="error"
            message={"something-went-wrong"}
            buttonTextInfo={"Go Back"}
            to={"SplashScreen"}
          />
        );
      } else {
        returnComponent = <>{children}</>;
      }
    } else {
      returnComponent = (
        <InformationMessage
          type={"error"}
          message={"no-access"}
          header={"no-access"}
          buttonTextInfo={"Login"}
          to={"SignIn"}
        />
      );
    }
  } else if (user && user.role === "admin") {
    if (user.is_authenticated != true) {
      returnComponent = (
        <InformationMessage
          header={"something-went-wrong"}
          type="error"
          message={"something-went-wrong"}
          buttonTextInfo={"Go Back"}
          to={"SplashScreen"}
        />
      );
    } else {
      returnComponent = <>{children}</>;
    }
  }

  return (
    <RouterContext.Provider value={{ user, gymGroup, setUser }}>
      {returnComponent}
    </RouterContext.Provider>
  );
};
