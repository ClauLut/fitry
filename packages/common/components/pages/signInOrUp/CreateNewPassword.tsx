import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import * as React from "react";
import { useClient } from "react-supabase";
import { useNavigator } from "../../../router/useNavigator";

import { useTranslation } from "react-i18next";
import { ModalStyle } from "../../base/modal/Modal";
import * as sc from "./SignInOrUp.sc";

export const CreateNewPassword: React.FunctionComponent = () => {
  const client = useClient();
  const navigator = useNavigator();
  const { user } = React.useContext(RouterContext);
  const [valid, setValid] = React.useState<boolean>(false);
  const [password, setPassword] = React.useState<string>();
  const [message, setMessage] = React.useState<string>();
  const [redirectTo, setRedirectTo] =
    React.useState<keyof RootStackParamList>();
  const [passwordRecovery, setPasswordRecovery] = React.useState(false);
  const [openModal, setOpenModal] = React.useState(false);
  const { t } = useTranslation();

  const handleSubmit = async () => {
    if (password && password.length > 0 && user) {
      const { data, error } = await client.auth.updateUser({
        password: password,
      });
      if (data) {
        setMessage(
          t("profile.createNewPassword.passwordUpdatedSuccess") ??
            "Password updated successfully!"
        );
        setOpenModal(true);
        setRedirectTo("Profile");
      }
      if (error) {
        setMessage(
          t("profile.createNewPassword.errorUpdating") ??
            "There was an error updating your password."
        );
        setOpenModal(true);
        setRedirectTo("Profile");
      }
    }
  };

  React.useEffect(() => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const email = urlParams.get("email");
    const token = urlParams.get("token");
  
    if (email != null && token != null) {
      client.auth.verifyOtp({ email, token, type: "recovery" }).then((res) => {
        if (res.data) {
          setPasswordRecovery(true);
        } else {
          setMessage(
            t("common.infoMessages.noAccess") ??
              "Sorry. You don't have access to this page."
          );
          setRedirectTo("SignIn");
          setPasswordRecovery(false);
          setOpenModal(true);
        }
      });
    } else if (user) {
      setMessage(
        t("common.infoMessages.noAccess") ??
          "Sorry. You don't have access to this page."
      );
      setRedirectTo("Profile");
      setPasswordRecovery(false);
      setOpenModal(true);
    } else {
      setMessage(
        t("common.infoMessages.noAccess") ??
          "Sorry. You don't have access to this page."
      );
      setRedirectTo("SignIn");
      setPasswordRecovery(false);
      setOpenModal(true);
    }
  }, []);
  return (
    <sc.Root>
      {openModal && message && redirectTo && (
        <ModalStyle
          infoModal
          body={message}
          onOutsideclick={() => setOpenModal(false)}
          onClickButton={() => navigator.navigate(redirectTo)}
          buttonTextInfo={t("main.elements.close") ?? "Close"}
        />
      )}
      {passwordRecovery && (
        <Form onValidationChange={setValid}>
          <sc.FormContent>
            <sc.StyledTextFieldContainer>
              <TextFormat type={"title"}>
                {t("profile.createNewPassword.createNewPassword") ??
                  "Create New Password"}
              </TextFormat>
              <TextField
                required
                label={t("profile.settings.password") ?? "Password"}
                labelId={"label-password-textfield"}
                name={"input-password"}
                value={password}
                onChange={setPassword}
                type="password"
                theme={"green"}
              />

              <PrimaryButton
                text={
                  t("profile.createNewPassword.savePassword") ?? "Save Password"
                }
                theme="green"
                type="primary"
                size="md"
                disabled={!valid}
                onClick={handleSubmit}
              />
            </sc.StyledTextFieldContainer>
          </sc.FormContent>
        </Form>
      )}
    </sc.Root>
  );
};
