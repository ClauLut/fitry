import * as React from "react";
import * as sc from "./CompleteProfile.sc";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import { ProfileImageUpload } from "@monorepo/common/components/base/form/profileImageUpload/ProfileImageUpload";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { useClient } from "react-supabase";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { FileContent } from "use-file-picker";
import { TextArea } from "@monorepo/common/components/base/form/textArea/TextArea";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import {
  GymGroupType,
  GymGroupTypeUpdate,
  UserTypeUpdate,
} from "@monorepo/common/database/DataTypes";
import { base64toFile, blobToBase64 } from "@monorepo/common/util/Helpers";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { useTranslation } from "react-i18next";
import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { ValidationErrors } from "@monorepo/common/util/Types";
import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { COUNTRIES } from "@monorepo/common/util/Countries";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

export const CompleteProfileGymGroup: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const client = useClient();
  const theme = "green";
  const navigator = useNavigator();
  const { fetchUserData, fetchUserNames } = useProfileDatabase();

  const [valid, setValid] = React.useState<boolean>();
  const [firstname, setFirstname] = React.useState<string>();
  const [lastname, setLastname] = React.useState<string>();
  const [gymName, setGymName] = React.useState<string>(); //gymname == username;
  const [gymCompanyName, setGymCompanyName] = React.useState<string>();
  const [street, setStreet] = React.useState<string>();
  const [city, setCity] = React.useState<string>();
  const [postcode, setPostcode] = React.useState<string>();
  const [country, setCountry] = React.useState<string>();
  const [profileImage, setProfileImage] = React.useState<FileContent>();
  const [gymInfo, setGymInfo] = React.useState<string>();
  const [websiteLink, setWebsiteLink] = React.useState<string>();
  const [usernames, setUsernames] = React.useState<Array<string>>();

  const [loading, setLoading] = React.useState<boolean>(true);
  const [saving, setSaving] = React.useState<boolean>(false);
  const [savedData, setSavedData] = React.useState<boolean>(false);

  // validate username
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
    }
    return validationErrors;
  };

  // fetch data
  async function fetchGymGroupData(userId: string) {
    return await client.from("gymgroup").select("*").eq("creator_uid", userId);
  }

  async function downloadGymGroupProfileImage(filepath: string) {
    return await client.storage.from("profileimages").download(filepath);
  }

  // set initial form values
  React.useEffect(() => {
    if (user) {
      // user name
      fetchUserData(user.user_uid)
        .then((res) => {
          if (res.data) {
            const resUserData = res.data[0];
            setFirstname(resUserData.firstname);
            setLastname(resUserData.lastname);
          } else {
            setLoading(false);
          }
        })
        .then(() => {
          // gymgroup data
          fetchGymGroupData(user.user_uid).then((res) => {
            console.warn(res, "gymgroup data");
            if (res.data) {
              setLoading(false);
              const resGymGroupData: GymGroupType = res.data[0];
              setGymInfo(resGymGroupData.info ?? undefined);
              setWebsiteLink(resGymGroupData.website_link ?? undefined);
              setCity(resGymGroupData.city ?? undefined);
              setCountry(resGymGroupData.country ?? undefined);
              setPostcode(resGymGroupData.postcode ?? undefined);
              setStreet(resGymGroupData.street ?? undefined);
              setGymCompanyName(resGymGroupData.gym_company_name ?? undefined);
              setGymName(resGymGroupData.name ?? undefined);

              if (resGymGroupData.picture_url) {
                // load image from storage
                downloadGymGroupProfileImage(resGymGroupData.picture_url)
                  .then((res) => {
                    console.warn(res, "profile image");
                    if (res.data) {
                      blobToBase64(res.data).then(
                        (blobRes: string | ArrayBuffer | null) => {
                          if (typeof blobRes == "string") {
                            const newFile: FileContent = {
                              content: blobRes,
                              lastModified: Date.now(),
                              name: "profile-image",
                              size: 0,
                              type: "",
                              arrayBuffer: function (): Promise<ArrayBuffer> {
                                throw new Error("Function not implemented.");
                              },
                              slice: function (
                                start?: number | undefined,
                                end?: number | undefined,
                                contentType?: string | undefined
                              ): Blob {
                                throw new Error("Function not implemented.");
                              },
                              stream: function (): ReadableStream<Uint8Array> {
                                throw new Error("Function not implemented.");
                              },
                              text: function (): Promise<string> {
                                throw new Error("Function not implemented.");
                              },
                            };
                            setProfileImage(newFile);
                          }
                        }
                      );
                    }
                  })
                  .then(() => {
                    setLoading(false);
                  });
              }
            }
          });
        });
    }
  }, []);

  const handleOnSave = async () => {
    setSaving(true);
    if (user) {
      const userData: UserTypeUpdate = {
        firstname: firstname,
        lastname: lastname,
        username: gymName,
      };

      let gymGroupUpdateData: GymGroupTypeUpdate = {
        name: gymName,
        gym_company_name: gymCompanyName,
        street: street,
        country: country,
        city: city,
        postcode: postcode,
        info: gymInfo,
        website_link: websiteLink,
      };

      // prepare profile image data and upload to file storage
      if (profileImage) {
        const filename = `${Date.now()}-${profileImage.name}-${user.username}`;
        const imageAsFile = base64toFile(profileImage.content, filename);
        if (imageAsFile) {
          const { data } = await client.storage
            .from("profileimages")
            .upload(filename, imageAsFile, {
              cacheControl: "3600",
              upsert: false,
            });
          if (data) {
            gymGroupUpdateData = {
              ...gymGroupUpdateData,
              picture_url: data?.path,
            };
          }
        }
      }
      // update user data
      client
        .from("user")
        .update([userData])
        .eq("user_uid", user.user_uid)
        .then((res) => console.warn(res, "update user data"));

      // update gymgroup data
      client
        .from("gymgroup")
        .update([gymGroupUpdateData])
        .eq("creator_uid", user.user_uid)
        .then((res) => console.warn(res, "response gym info update"));
    }

    setSaving(false);
    setSavedData(true);
  };

  if (loading) {
    return <Loading />;
  } else if (saving) {
    return <Loading saving />;
  } else {
    return (
      <sc.Root>
        <CancelButton
          to="Settings"
          withoutText={true}
          bgColorButton="Green300"
        />
        <TextFormat type={"title"}>
          {t("profile.completeProfile.createYourProfile") ??
            "Let's create your profile!"}
        </TextFormat>
        <Form onValidationChange={setValid}>
          <FormSectionContainer numberSection={1} badgeColor={theme}>
            <TextFormat type="body1Bold">
              {t("profile.completeProfile.uploadProfileImage") ??
                "Upload an profile image"}
            </TextFormat>
            <ProfileImageUpload
              theme={theme}
              image={profileImage}
              onImageChange={setProfileImage}
              defaultImage={
                user?.role === "gymgroup_owner"
                  ? ImageDefinitions.placeholderGymGroup
                  : ImageDefinitions.placeholderFitFriend
              }
            />
          </FormSectionContainer>

          <FormSectionContainer
            numberSection={2}
            badgeColor={theme}
            title={
              t("profile.completeProfile.shareInfoAboutGym") ??
              "Share some information about the gym"
            }
          >
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.groupName") ?? "GymGroup name"}
              labelId={"label-gymname-textfield"}
              name={"input-gymname"}
              value={gymName}
              onChange={setGymName}
              customValidation={validateUsername}
            />
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.companyName") ?? "Company name"}
              labelId={"label-companyName-textfield"}
              name={"input-companyName"}
              value={gymCompanyName}
              onChange={setGymCompanyName}
            />
            <TextField
              onChange={setWebsiteLink}
              value={websiteLink}
              label={t("profile.completeProfile.websitelink") ?? "Website Link"}
              labelId={"website-link"}
              name={"website-link"}
              type="url"
              theme={theme}
            />
            <TextArea
              theme={theme}
              label={t("profile.completeProfile.info") ?? "Info"}
              onChange={setGymInfo}
              labelId={"gym-info"}
              name={"gym-info"}
              value={gymInfo}
            />
          </FormSectionContainer>

          <FormSectionContainer
            numberSection={3}
            badgeColor={theme}
            title={
              t("profile.completeProfile.gymOwnerInformation") ??
              "Share some information about the gym's owner"
            }
          >
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.firstname") ?? "Firstname"}
              labelId={"label-firstname-textfield"}
              name={"input-firstname"}
              value={firstname}
              onChange={setFirstname}
            />
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.lastname") ?? "Lastname"}
              labelId={"label-lastname-textfield"}
              name={"input-lastname"}
              value={lastname}
              onChange={setLastname}
            />
          </FormSectionContainer>

          <FormSectionContainer
            numberSection={4}
            badgeColor={theme}
            title={
              t("profile.completeProfile.gymLocation") ??
              "Where is the gym located?"
            }
          >
            <DropDown
              withCustomInput
              required
              theme={theme}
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
                theme={theme}
                label={t("profile.signUp.zipCode") ?? "Zip code"}
                labelId={"label-postcode-textfield"}
                name={"input-postcode"}
                value={postcode}
                onChange={setPostcode}
                type="number"
              />
              <TextField
                required
                theme={theme}
                label={t("profile.signUp.city") ?? "City"}
                labelId={"label-city-textfield"}
                name={"input-city"}
                value={city}
                onChange={setCity}
              />
            </sc.InlineContainer>
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.street") ?? "Street"}
              labelId={"label-street-textfield"}
              name={"input-street"}
              value={street}
              onChange={setStreet}
            />
          </FormSectionContainer>
          <sc.ButtonContainer>
            <PrimaryButton
              type={"primary"}
              theme={theme}
              size={"md"}
              text={t("main.elements.save") ?? "Save"}
              disabled={!valid}
              onClick={handleOnSave}
            />
          </sc.ButtonContainer>
        </Form>

        {savedData && (
          <ModalStyle
            body={
              t("profile.completeProfile.infoModalSuccessfullySaved") ??
              "Your data has been saved successfully."
            }
            infoModal={true}
            onClickButton={() => navigator.navigate("Settings")}
            buttonTextInfo="Okay"
            theme={theme}
          />
        )}
      </sc.Root>
    );
  }
};
