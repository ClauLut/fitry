import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { ScrollView } from "@monorepo/common/components/base/scrollview/ScrollView";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import {
  ACTION_REGISTER_INSERT,
  UserTypeInsert,
  UserTypeUpdate,
} from "@monorepo/common/database/DataTypes";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { ValidationErrors } from "@monorepo/common/util/Types";
import React, { FunctionComponent, useState } from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import * as sc from "./SignInOrUp.sc";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { hasWhiteSpace } from "@monorepo/common/util/Helpers";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";
import { CheckBox } from "@monorepo/common/components/base/form/checkBox/CheckBox";
import { Colors } from "@monorepo/common/util/Colors";

export const SignUpUser: FunctionComponent = () => {
  const client = useClient();
  const navigator = useNavigator();

  const [valid, setValid] = React.useState<boolean>(false);
  const [firstname, setFirstname] = useState<string>();
  const [lastname, setLastname] = useState<string>();
  const [username, setUsername] = useState<string>();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [responseMessage, SetResponseMessage] = useState<string>();
  const [loadingScreen, setLoadingScreen] = useState<boolean>(false);
  const [usernames, setUsernames] = useState<Array<string>>();
  const [emails, setEmails] = useState<Array<string>>();
  const [checked, setChecked] = useState<boolean>(false);

  const { t } = useTranslation();
  const { fetchUserNames } = useProfileDatabase();

  React.useEffect(() => {
    fetchUserNames();
    loadEmails();
  }, []);

  React.useEffect(() => {
    loadEmails();
    const newUserSubscription = client
      .channel("newUserSubscription")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "user" },
        (payload) => {
          loadEmails();
        }
      )
      .subscribe();

    return () => {
      newUserSubscription.unsubscribe();
    };
  }, []);

  const loadEmails = () => {
    client
      .from("user")
      .select("email")
      .then((res) => {
        if (res.data) {
          const resultData = res.data.map((userData) => userData.email);
          setEmails(resultData);
          setEmail((prevState) => prevState);
        }
      });
  };

  const validateUsername = (object: string | number | Date | null) => {
    let validationErrors: ValidationErrors = [];
    fetchUserNames().then((res) => {
      if (res.data) {
        const resultData = res.data.map((userData) => userData.username);
        setUsernames(resultData);
      }
    });
    if (typeof object == "string" && object.length > 0) {
      if (usernames?.find((element) => element == object)) {
        validationErrors.push({
          errorMessage:
            t("common.errorMessages.usernameNotAvailable") ??
            "Username already in use",
          error: "USED USERNAME",
        });
      }
      if (hasWhiteSpace(object)) {
        validationErrors.push({
          errorMessage:
            t("common.errorMessages.whiteSpaceDeteced") ??
            "Whitespace characters are not allowed.",
          error: "WHITESPACE CHAR",
        });
      }
    }
    return validationErrors;
  };

  const validateEmails = (object: string | number | Date | null) => {
    let validationErrors: ValidationErrors = [];
    if (typeof object == "string" && object.length > 0) {
      if (emails?.find((element) => element == object)) {
        validationErrors.push({
          errorMessage:
            t("common.errorMessages.emailNotAvailable") ??
            "Email already in use",
          error: "USED EMAIL",
        });
      }
    }
    return validationErrors;
  };

  const trackingGoogleAd = (refererUrl: string) => {
    const newAction: ACTION_REGISTER_INSERT = {
      referrer: refererUrl,
      username: username,
    };
    client
      .from("ACTION_REGISTER")
      .insert([newAction])
      .select("*")
      .then((res) => {
        console.log(res);
      });
  };

  const handleSubmit = async () => {
    trackingGoogleAd(document.referrer);
    // insert data
    if (email && password) {
      const { data, error } = await client.auth.signUp({
        email,
        password,
      });

      if (error) {
        SetResponseMessage(error.message);
      } else if (firstname && lastname && username && data.user?.id) {
        const newUser: UserTypeInsert = {
          firstname: firstname,
          lastname: lastname,
          email: email,
          user_uid: data.user?.id,
          username: username,
          role: "fitfriend",
          is_authenticated: false,
        };
        client
          .from("user")
          .insert([newUser])
          .then((inserted) => {
            SetResponseMessage(
              t("profile.signUp.userCreatedSuccess") ??
                "User created successfully"
            );
            setLoadingScreen(true);
          });
      }
    }
  };

  if (loadingScreen) {
    return (
      <ModalStyle
        body={
          t("profile.signUp.waitingForEmailConfirmation") ??
          "Waiting for email confirmation... Please check your mail for further steps!"
        }
        infoModal={true}
        onClickButton={() => navigator.navigate("SplashScreen")}
        buttonTextInfo={t("main.elements.okey") ?? "Okay"}
      />
    );
  } else {
    return (
      <sc.Root>
        <sc.InnerContainer>
          <CancelButton />
          <ScrollView>
            <Form onValidationChange={(valid) => setValid(valid)}>
              <sc.FormContent>
                <TextFormat>
                  {t("profile.signUp.signUpAsFitFriend") ??
                    "Sign Up as FitFriend"}
                </TextFormat>
                <sc.StyledTextFieldContainer>
                  <TextField
                    required
                    label={t("profile.signUp.firstname") ?? "Firstname"}
                    labelId={"label-firstname-textfield"}
                    name={"input-firstname"}
                    value={firstname}
                    onChange={setFirstname}
                  />
                  <TextField
                    required
                    label={t("profile.signUp.lastname") ?? "Lastname"}
                    labelId={"label-lastname-textfield"}
                    name={"input-lastname"}
                    value={lastname}
                    onChange={setLastname}
                  />
                  <TextField
                    required
                    label={t("profile.signUp.username") ?? "Username"}
                    labelId={"label-username-textfield"}
                    name={"input-username"}
                    value={username}
                    minLength={5}
                    customValidation={validateUsername}
                    onChange={setUsername}
                  />
                  <TextField
                    required
                    label={t("profile.createNewPassword.email") ?? "Email"}
                    labelId={"label-Email-textfield"}
                    name={"input-Email"}
                    value={email}
                    onChange={setEmail}
                    customValidation={validateEmails}
                    type="email"
                  />
                  <TextField
                    required
                    label={t("profile.settings.password") ?? "Password"}
                    labelId={"label-password-textfield"}
                    name={"input-password"}
                    value={password}
                    onChange={setPassword}
                    type="password"
                  />
                  <sc.CeckBoxContainer>
                    <CheckBox
                      setIsChecked={setChecked}
                      onChange={() => {}}
                      checked={checked}
                      required
                      labelId={"data-privacy-check"}
                      label={""}
                      name={"data-privacy-check"}
                    />
                    <TextFormat
                      type="inputLabel"
                      customColor={Colors.Grey400}
                      marginBlock={0}
                    >
                      {t("profile.signUp.dataPrivacy") ??
                        "I consent to my data being stored and processed by the app. The deletion of my data can be requested from support at any time."}
                    </TextFormat>
                  </sc.CeckBoxContainer>
                </sc.StyledTextFieldContainer>
                <PrimaryButton
                  text={t("profile.signUp.signUp") ?? "Sign Up"}
                  theme="lila"
                  type="primary"
                  size="md"
                  disabled={!valid || !checked}
                  onClick={handleSubmit}
                />
                <TextFormat type={"body1Regular"}>{responseMessage}</TextFormat>
              </sc.FormContent>
            </Form>
          </ScrollView>
        </sc.InnerContainer>
      </sc.Root>
    );
  }
};
