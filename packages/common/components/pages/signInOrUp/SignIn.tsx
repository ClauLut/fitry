import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { RedirectRoute } from "@monorepo/common/router/RedirectRoute";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import * as React from "react";
import { useClient } from "react-supabase";

import { useTranslation } from "react-i18next";
import { Colors } from "../../../util/Colors";
import { Link } from "../../essentials/link/Link";
import * as sc from "./SignInOrUp.sc";
import { CancelButton } from "../../base/cancelButton/CancelButton";

type SignInProps = {
  withoutCancelButton?: boolean;
};
export const SignIn: React.FunctionComponent<SignInProps> = ({
  withoutCancelButton,
}: SignInProps) => {
  const client = useClient();
  const [valid, setValid] = React.useState<boolean>(false);
  const [email, setEmail] = React.useState<string>();
  const [password, setPassword] = React.useState<string>();
  const [success, setSuccess] = React.useState<boolean>();
  const { setUser } = React.useContext(RouterContext);
  const [errorMessage, setErrorMessage] = React.useState<string>();
  const { t } = useTranslation();

  const getUserById = async (user_uid: string | undefined) => {
    if (user_uid) {
      const { data: users, error } = await client
        .from("user")
        .select("*")
        .eq("user_uid", user_uid);
      return users ? users[0] : undefined;
    } else {
      return undefined;
    }
  };

  const handleSubmit = () => {
    if (email && password) {
      client.auth
        .signInWithPassword({
          email: email,
          password: password,
        })
        .then((res) => {
          if (!res.error) {
            setSuccess(true);
            getUserById(res.data.user?.id).then((userData) => {
              if (setUser) {
                setUser(userData);
              }
            });
          } else {
            setErrorMessage(
              t("profile.signIn.invalidCredentials") ??
                "Invalid login credentials. Please try again."
            );
          }
        });
    }
  };

  if (success) {
    return <RedirectRoute to={"Training"} />;
  } else {
    return (
      <sc.Root>
        {!withoutCancelButton && <CancelButton />}
        <Form onValidationChange={setValid}>
          <sc.FormContent>
            <TextFormat>
              {t("profile.signIn.titleSignIn") ?? "Sign In"}
            </TextFormat>
            <sc.StyledTextFieldContainer>
              <TextField
                required
                label={t("profile.createNewPassword.email") ?? "Email"}
                labelId={"label-email-textfield"}
                name={"input-email"}
                value={email}
                type="email"
                onChange={setEmail}
              />
              <TextField
                required
                label={t("profile.settings.password") ?? "Password"}
                labelId={"label-password-textfield"}
                name={"input-password"}
                value={password}
                onChange={setPassword}
                type="password"
                disablePasswordValidation
              />

              {errorMessage && (
                <TextFormat type="smallRegular" customColor={Colors.WarningRed}>
                  {errorMessage}
                </TextFormat>
              )}
            </sc.StyledTextFieldContainer>
            <PrimaryButton
              text={t("profile.signIn.titleSignIn") ?? "Sign In"}
              theme="lila"
              type="primary"
              size="md"
              disabled={!valid}
              onClick={handleSubmit}
            />
            <Link withATag to={"ResetPassword"}>
              <TextFormat type={"linkText"} customColor={Colors.Lila500}>
                {t("profile.signIn.forgotPassword") ?? "Forgot your password?"}
              </TextFormat>
            </Link>
          </sc.FormContent>
        </Form>
      </sc.Root>
    );
  }
};
