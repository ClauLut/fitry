import * as React from "react";
import { useClient } from "react-supabase";
import {
  GymGroupTypeInsert,
  UserTypeInsert,
} from "@monorepo/common/database/DataTypes";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import * as sc from "./SignInOrUp.sc";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { useTranslation } from "react-i18next";
import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { COUNTRIES } from "@monorepo/common/util/Countries";
import { ValidationErrors } from "@monorepo/common/util/Types";
import { CheckBox } from "@monorepo/common/components/base/form/checkBox/CheckBox";
import { Colors } from "@monorepo/common/util/Colors";

export const SignUpGymGroup: React.FunctionComponent = () => {
  const client = useClient();
  const navigator = useNavigator();
  const { t } = useTranslation();

  const [firstname, setFirstname] = React.useState<string>();
  const [lastname, setLastname] = React.useState<string>();
  const [email, setEmail] = React.useState<string>();
  const [street, setStreet] = React.useState<string>();
  const [postcode, setPostcode] = React.useState<string>();
  const [city, setCity] = React.useState<string>();
  const [country, setCountry] = React.useState<string>();
  const [password, setPassword] = React.useState<string>();
  const [groupName, setGroupName] = React.useState<string>();
  const [companyName, setCompanyName] = React.useState<string>();
  const [valid, setValid] = React.useState<boolean>(false);
  const [emails, setEmails] = React.useState<Array<string>>();
  const [responseMessage, SetResponseMessage] = React.useState<string>();
  const [loadingScreen, setLoadingScreen] = React.useState<boolean>(false);
  const [checked, setChecked] = React.useState<boolean>(false);

  //TODO: refactor subscription and only change updated rows and trigger validation if row is changed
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

  const handleSubmit = async () => {
    if (email && password) {
      const { data, error } = await client.auth.signUp({
        email,
        password,
      });

      if (error) {
        SetResponseMessage(error.message);
      } else if (
        firstname &&
        lastname &&
        groupName &&
        data.user?.id &&
        postcode &&
        city &&
        country &&
        street &&
        companyName
      ) {
        const newUser: UserTypeInsert = {
          firstname: firstname,
          lastname: lastname,
          email: email,
          user_uid: data.user?.id,
          username: groupName.replace(/\s/g, "_"),
          role: "gymgroup_owner",
          is_authenticated: false,
        };

        const newGroup: GymGroupTypeInsert = {
          name: groupName,
          creator_uid: data.user?.id,
          postcode: postcode,
          street: street,
          city: city,
          country: country,
          gym_company_name: companyName,
          accepted: false,
        };

        //TODO: loading screen
        client
          .from("user")
          .insert([newUser])
          .then(() => {
            client
              .from("gymgroup")
              .insert([newGroup])
              .then(() => {
                SetResponseMessage(
                  t("profile.signUp.userCreatedSuccess") ??
                    "User created successfully"
                );
                setLoadingScreen(true);
              });
          });
      }
    }
  };

  if (loadingScreen) {
    return (
      <ModalStyle
        body="Waiting for email confirmation... Please check your mail for further steps!"
        infoModal={true}
        onClickButton={() => navigator.navigate("SplashScreen")}
        buttonTextInfo="Okay"
      />
    );
  } else {
    return (
      <>
        <CancelButton to="SplashScreen" />
        <Form onValidationChange={setValid}>
          <sc.FormContent>
            <TextFormat>
              {t("profile.signUp.signupAsGymGroup") ?? "Sign Up as GymGroup"}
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
                label={t("profile.createNewPassword.email") ?? "Email"}
                labelId={"label-Email-textfield"}
                name={"input-Email"}
                type="email"
                value={email}
                customValidation={validateEmails}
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
              />

              <TextFormat>
                {t("profile.signUp.infoAboutGym") ??
                  "Information about GymGroup"}
              </TextFormat>

              <TextField
                required
                label={t("profile.signUp.groupName") ?? "GymGroup name"}
                labelId={"label-groupname-textfield"}
                name={"input-groupname"}
                value={groupName}
                onChange={setGroupName}
              />
              <TextField
                required
                label={t("profile.signUp.companyName") ?? "Company name"}
                labelId={"label-company-name-textfield"}
                name={"input-company-name"}
                value={companyName}
                onChange={setCompanyName}
              />
              <DropDown
                withCustomInput
                required
                label={t("profile.signUp.country") ?? "Country"}
                onChange={setCountry}
                options={COUNTRIES.map((country) => {
                  return { value: country, label: country };
                })}
                value={country}
                labelId={"label-country-textfield"}
                name={"input-country"}
              />
              <sc.InlineContainer>
                <TextField
                  required
                  label={t("profile.signUp.zipCode") ?? "Zip code"}
                  type="number"
                  labelId={"label-postcode-textfield"}
                  name={"input-postcode"}
                  value={postcode}
                  onChange={setPostcode}
                />
                <TextField
                  required
                  label={t("profile.signUp.city") ?? "City"}
                  labelId={"label-city-textfield"}
                  name={"input-city"}
                  value={city}
                  onChange={setCity}
                />
              </sc.InlineContainer>
              <TextField
                required
                label={t("profile.signUp.street") ?? "Street"}
                labelId={"label-street-textfield"}
                name={"input-street"}
                value={street}
                onChange={setStreet}
              />
              <sc.CeckBoxContainer>
                <CheckBox
                  setIsChecked={setChecked}
                  onChange={()=>{}}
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
      </>
    );
  }
};
