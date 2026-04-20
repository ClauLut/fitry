import * as React from "react";
import { useClient } from "react-supabase";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import * as sc from "./SettingsScreen.sc";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { CardSettings } from "@monorepo/common/components/base/cardSettings/CardSettings";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { useTranslation } from "react-i18next";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { useNavigator } from "@monorepo/common/router/useNavigator";

export const SettingsScreen: React.FunctionComponent = () => {
  const client = useClient();
  const { t } = useTranslation();
  const navigator = useNavigator();
  const [signedOut, setSignedOut] = React.useState<boolean>(false);
  const { setUser, user } = React.useContext(RouterContext);
  const [modalDelete, setmodalDelete] = React.useState<boolean>(false);

  const SignOut = async () => {
    const { error } = await client.auth.signOut();
    if (error) {
      //TODO: error message
    } else {
      setSignedOut(true);
      if (setUser) {
        setUser(undefined);
      }
    }
  };

  const DeleteAccount = async () => {
    //Delete user from auth schema
    const { data: dataAuth, error: errorAuth } = await client.functions.invoke(
      "delete-account"
    );
    if (!errorAuth) {
      // Delete user from public schema
      const response = await client
        .from("user")
        .delete()
        .eq("user_uid", user?.user_uid);

      if (!response.error) {
        SignOut();
      }
    }
  };

  if (signedOut) {
    return <RedirectRoute to={"SplashScreen"} />;
  } else {
    return (
      <sc.Root>
        <CancelButton
          to="Profile"
          withoutText={true}
          bgColorButton="Green300"
        />
        <TextFormat type={"title"}>
          {t("profile.settings.titleSettings") ?? "Settings"}
        </TextFormat>
        <sc.SettingsContainer>
          {user && (
            <CardSettings
              icon="imageGrey200"
              text={
                t("profile.settings.completeYourProfile") ??
                "Complete your Profile"
              }
              to={
                user.role === "gymgroup_owner"
                  ? "CompleteProfileGymGroup"
                  : "CompleteProfileFitFriend"
              }
            />
          )}
          {/*<CardSettings icon="passwordGrey200" text={t("profile.settings.password") ?? "Password"} to="Profile" />*/}
          <CardSettings
            icon="imprintGrey200"
            text={t("profile.settings.imprintSupport") ?? "Imprint & Support"}
            to="Imprint"
          />
          <CardSettings
            icon="swatchBookGrey200"
            text={t("profile.settings.preferences") ?? "Preferences"}
            to="Preferences"
          />
        </sc.SettingsContainer>

        <sc.ButtonContainer>
          <PrimaryButton
            text={t("profile.settings.signOut") ?? "Sign out"}
            type={"primary"}
            size={"md"}
            theme={"green"}
            onClick={SignOut}
          />
          <PrimaryButton
            text={t("profile.settings.deleteAccount") ?? "Delete Account"}
            type={"warning"}
            size={"sm"}
            theme={"green"}
            onClick={() => setmodalDelete(true)}
          />
        </sc.ButtonContainer>
        {modalDelete && (
          <ModalStyle
            body={
              t("profile.settings.deleteModalInfo") ??
              "Are you sure to delete you account?"
            }
            deleteCancelModal={true}
            onClickButton={DeleteAccount}
            onClickCancel={() => setmodalDelete(false)}
          />
        )}
      </sc.Root>
    );
  }
};
