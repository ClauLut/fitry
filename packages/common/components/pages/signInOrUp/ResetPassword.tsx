import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { useNavigator } from "../../../router/useNavigator";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { ModalStyle } from "../../base/modal/Modal";
import * as sc from "./SignInOrUp.sc";

export const ResetPassword: React.FunctionComponent = () => {
  const client = useClient();
  const navigator = useNavigator();
  const [email, setEmail] = React.useState<string>();
  const [message, setMessage] = React.useState<string>();
  const [passwordRecovery, setPasswordRecovery] = React.useState(true);
  const [openModal, setOpenModal] = React.useState(false);
  const { t } = useTranslation();

  const handleResetPassword = () => {
    if (email) {
      const url = `${process.env.PASSWORD_RESET_REDIRECT_URL}`;
      client.auth
        .resetPasswordForEmail(email, {
          redirectTo: url,
        })
        .then((res) => {
          if (res.data) {
            setMessage(
              t("profile.createNewPassword.passwordResetSuccess") ??
                "Password reset was successful! Please check your mails!"
            );
            setOpenModal(true);
          } else if (res.error) {
            setMessage(
              t("profile.createNewPassword.errorPasswordReset") ??
                "Sorry. We could not reset your password."
            );
            setOpenModal(true);
          }
        });
    }
  };

  return (
    <sc.Root>
      {openModal && message && (
        <ModalStyle
          infoModal
          body={message}
          onOutsideclick={() => setOpenModal(false)}
          onClickButton={() => {
            setOpenModal(false);
            navigator.navigate("SplashScreen");
          }}
          buttonTextInfo={t("main.elements.close") ?? "Close"}
        />
      )}
      <CancelButton to="SignIn" />
      {passwordRecovery && (
        <Form>
          <sc.FormContent>
            <sc.StyledTextFieldContainer>
              <TextFormat>
                {t("profile.createNewPassword.resetPassword") ??
                  "Reset Password"}
              </TextFormat>
              <TextField
                required
                label={t("profile.createNewPassword.email") ?? "Email"}
                labelId={"label-email-textfield"}
                name={"input-email"}
                value={email}
                type="email"
                onChange={setEmail}
              />

              <PrimaryButton
                text={
                  t("profile.createNewPassword.resetPassword") ??
                  "Reset Password"
                }
                theme="lila"
                type="primary"
                size="md"
                onClick={handleResetPassword}
              />
            </sc.StyledTextFieldContainer>
          </sc.FormContent>
        </Form>
      )}
    </sc.Root>
  );
};
