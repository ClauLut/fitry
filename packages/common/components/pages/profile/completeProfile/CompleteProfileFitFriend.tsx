import * as React from "react";
import * as sc from "./CompleteProfile.sc";
import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Form } from "@monorepo/common/components/base/form/Form/Form";
import { Switch } from "@monorepo/common/components/base/switch/Switch";
import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import { MultipleValueCheckBox } from "@monorepo/common/components/base/form/multipleValueCheckBox/MultipleValueCheckBox";
import { FormSectionContainer } from "@monorepo/common/components/layout/formSectionContainer/FormSectionContainer";
import { DatePicker } from "@monorepo/common/components/base/datePicker/DatePicker";
import { ProfileImageUpload } from "@monorepo/common/components/base/form/profileImageUpload/ProfileImageUpload";
import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import {
  TagTypeInsert,
  UserSettingType,
  UserSettingTypeInsert,
  UserType,
  UserTypeUpdate,
} from "@monorepo/common/database/DataTypes";
import { useClient } from "react-supabase";
import { RouterContext } from "@monorepo/common/router/RouteContainer";
import { FileContent } from "use-file-picker";
import { base64toFile, blobToBase64 } from "@monorepo/common/util/Helpers";
import { ModalStyle } from "@monorepo/common/components/base/modal/Modal";
import { useNavigator } from "@monorepo/common/router/useNavigator";
import { useTranslation } from "react-i18next";
import { ImageDefinitions } from "@monorepo/common/util/Icons";
import { TextField } from "@monorepo/common/components/base/form/textField/TextField";
import { COUNTRIES } from "@monorepo/common/util/Countries";
import { Loading } from "@monorepo/common/components/base/loading/Loading";
import { View } from "@monorepo/common/components/essentials/view/View";
import { ValidationErrors } from "@monorepo/common/util/Types";
import { useProfileDatabase } from "@monorepo/common/util/hooks/useProfileDatabase";

const genderOptions: OptionType[] = [
  { label: "female", value: "female" },
  { label: "male", value: "male" },
  { label: "diverse", value: "diverse" },
];

export const CompleteProfileFitFriend: React.FunctionComponent = () => {
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const client = useClient();
  const {
    fetchProfileImage,
    fetchUserData,
    fetchUserSettingData,
    fetchTagOptions,
    fetchUserTags,
    fetchUserNames,
  } = useProfileDatabase();
  const theme = "green";
  const navigator = useNavigator();

  const [valid, setValid] = React.useState<boolean>();
  const [firstname, setFirstname] = React.useState<string>();
  const [lastname, setLastname] = React.useState<string>();
  const [username, setUsername] = React.useState<string>();
  const [profileImage, setProfileImage] = React.useState<FileContent>();
  const [showActiveState, setShowActiveState] = React.useState<boolean>(false);
  const [birthDate, setBirthDate] = React.useState<Date>();
  const [showBithdate, setShowBithdate] = React.useState<boolean>(false);
  const [gender, setGender] = React.useState<string>();
  const [showGender, setShowGender] = React.useState<boolean>(false);
  const [street, setStreet] = React.useState<string>();
  const [country, setCountry] = React.useState<string>();
  const [showCountry, setShowCountry] = React.useState<boolean>(false);
  const [city, setCity] = React.useState<string>();
  const [showCity, setShowCity] = React.useState<boolean>(false);
  const [postcode, setPostcode] = React.useState<string>();
  const [tags, setTags] = React.useState<Array<string> | string>([]);
  const [usernames, setUsernames] = React.useState<Array<string>>();
  const [selectedTagOptions, setSelectedTagOptions] =
    React.useState<OptionType[]>();
  const [tagOptions, setTagOptions] = React.useState<Array<OptionType>>();
  const [existingProfileInfo, setExistingProfileInfo] = React.useState(false);
  const [existingSettings, setExistingSettings] = React.useState(false);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [saving, setSaving] = React.useState<boolean>(false);
  const [savedData, setSavedData] = React.useState<boolean>(false);

  // fetch tag options
  React.useEffect(() => {
    fetchTagOptions().then((res) => {
      console.warn(res, "tag options");
      if (res.data) {
        const tagOptionsMapped = res.data.map((item) => {
          return { label: item.tag_name, value: item.tag_id };
        });
        setTagOptions(tagOptionsMapped);
      }
    });
  }, []);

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

  // set initial form values
  React.useEffect(() => {
    if (user) {
      // user data
      fetchUserData(user.user_uid)
        .then((res) => {
          if (res.data) {
            const resUserData: UserType = res.data[0];
            if (resUserData.picture_url) {
              fetchProfileImage(resUserData.picture_url).then((res) => {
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
              });
            }

            setExistingProfileInfo(true);
            setFirstname(resUserData.firstname);
            setLastname(resUserData.lastname);
            setUsername(resUserData.username);
            setBirthDate(
              resUserData.birth_date
                ? new Date(resUserData.birth_date)
                : undefined
            );
            setGender(resUserData.gender ?? undefined);
            setCity(resUserData.city ?? undefined);
            setCountry(resUserData.country ?? undefined);
            setPostcode(resUserData.postcode ?? undefined);
            setStreet(resUserData.street ?? undefined);
            setLoading(false);
          }
        })
        .then(() =>
          // user setting data
          fetchUserSettingData(user.user_uid).then((res) => {
            if (res.data && res.data?.length > 0) {
              const resUserSettingData: UserSettingType = res.data[0];
              setExistingSettings(true);
              setShowActiveState(
                resUserSettingData.show_active_status ?? false
              );
              setShowBithdate(resUserSettingData.show_birth_data ?? false);
              setShowGender(resUserSettingData.show_gender ?? false);
              setShowCity(resUserSettingData.show_city ?? false);
              setShowCountry(resUserSettingData.show_country ?? false);
            } else {
              setExistingSettings(false);
            }
          })
        )
        .then(() =>
          // user selected tags
          fetchUserTags(user.user_uid).then((res) => {
            console.warn(res, "tags data");
            if (res.data) {
              let currentTagIds: string[] = [];
              let currentTagOptions: OptionType[] = [];
              res.data.forEach((tag) => {
                currentTagIds.push(tag.tag_id);
                currentTagOptions.push({
                  label: tag.tag_name,
                  value: tag.tag_id,
                });
              });
              setTags(currentTagIds);
              setSelectedTagOptions(currentTagOptions);
            }
          })
        )
        .then(() => {
          setLoading(false);
        });
    }
  }, []);

  // save data
  const handleOnSave = async () => {
    setSaving(true);
    if (user) {
      // prepare user setting data
      const userSettingData: UserSettingTypeInsert = {
        show_active_status: showActiveState,
        show_birth_data: showBithdate,
        show_city: showCity,
        show_country: showCountry,
        show_gender: showGender,
        user_uid: user.user_uid,
      };

      // prepare user data
      let userData: UserTypeUpdate = {
        firstname: firstname,
        lastname: lastname,
        username: username,
        birth_date: birthDate?.toISOString(),
        gender: gender,
        street: street,
        country: country,
        city: city,
        postcode: postcode,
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
            userData = {
              ...userData,
              picture_url: data?.path,
            };
          }
        }
      }

      // prepare tags data
      const currentTags = Array.isArray(tags) ? tags : [tags];
      const customsTagsArray: Array<TagTypeInsert> = [];
      const tagInsertArray: Array<string> = [];

      currentTags?.forEach((item) => {
        if (
          tagOptions?.find((option) => option.value == item) ||
          selectedTagOptions?.find((option) => option.value === item)
        ) {
          tagInsertArray.push(item);
        } else {
          const newCustomTagInsertData: TagTypeInsert = {
            tag_name: item,
            creator_id: user.user_uid,
          };
          customsTagsArray.push(newCustomTagInsertData);
        }
      });

      if (customsTagsArray.length > 0) {
        client
          .from("tag")
          .insert(customsTagsArray)
          .select("*")
          .then((insertRes) => {
            console.warn(insertRes, "insert custom tag in tag table");
            if (insertRes.data) {
              const tagUserDataInsert = insertRes.data.map((tagData) => {
                return {
                  tag_id: tagData.tag_id,
                  user_id: tagData.creator_id,
                };
              });
              client
                .from("tag_user")
                .insert(tagUserDataInsert)
                .then((tagUserRes) => {
                  console.warn(tagUserRes, "tag_user inserted custom tag");
                });
            }
          });
      }

      if (tagInsertArray.length > 0) {
        const tagUserDataInsert = tagInsertArray.map((tagData) => {
          return {
            tag_id: tagData,
            user_id: user.user_uid,
          };
        });
        client
          .from("tag_user")
          .delete()
          .eq("user_id", user.user_uid)
          .then((deleteRes) => {
            console.warn("delete response", deleteRes);

            client
              .from("tag_user")
              .insert(tagUserDataInsert)
              .then((tagUserRes) => {
                console.warn(tagUserRes, "tag_user inserted option tag");
              });
          });
      }

      if (existingProfileInfo) {
        // update user data
        client
          .from("user")
          .update([userData])
          .eq("user_uid", user.user_uid)
          .then((res) => console.warn(res, "update user data"));
      }

      if (existingSettings) {
        // update user setting data
        client
          .from("user_setting")
          .update([userSettingData])
          .eq("user_uid", user.user_uid)
          .select("*")
          .then((res) => console.warn(res, "update user settigs blub"));
      } else {
        client
          .from("user_setting")
          .insert([userSettingData])
          .select("*")
          .then((res) => console.warn(res, "insert user settigs"));
      }
    }

    setSaving(false);
    setSavedData(true);
  };

  if (loading) {
    return <Loading />;
  } else if (saving) {
    return <Loading saving />;
  } else
    return (
      <sc.Root>
        <CancelButton
          to="Settings"
          withoutText={true}
          bgColorButton="Green300"
        />
        <TextFormat type={"title"}>
          {existingProfileInfo
            ? t("profile.completeProfile.changeYourProfileInformation") ??
              "Change your profile information!"
            : t("profile.completeProfile.createYourProfile") ??
              "Let's create your profile!"}
        </TextFormat>
        <Form onValidationChange={setValid}>
          <FormSectionContainer
            numberSection={1}
            badgeColor={theme}
            title={
              t("profile.completeProfile.uploadProfileImage") ??
              "Upload an profile image"
            }
          >
            <ProfileImageUpload
              image={profileImage}
              onImageChange={setProfileImage}
              theme={theme}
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
              t("profile.completeProfile.shareYourActiveState") ??
              "Share your active state"
            }
          >
            <Switch
              value={showActiveState}
              onValueChange={setShowActiveState}
              text={
                t("profile.completeProfile.infoActiveState") ??
                "The active state is shown on your Profile during your workouts. It's only visible for your FitFriends and to other GymGroup members."
              }
            />
          </FormSectionContainer>

          <FormSectionContainer
            numberSection={3}
            badgeColor={theme}
            title={
              t("profile.completeProfile.chooseTagsThatDescribeYou") ??
              "Choose tags that describe you best"
            }
          >
            {tagOptions && (
              <MultipleValueCheckBox
                theme={theme}
                value={tags}
                onChange={setTags}
                label={
                  t("profile.completeProfile.yourInterests") ?? "Your interests"
                }
                options={tagOptions}
                labelId={"interest-tags"}
                name={"interest-tags"}
                withCustomInput={true}
                createCustomTagOnBlur={true}
                initialOptionValues={selectedTagOptions}
              />
            )}
          </FormSectionContainer>

          <FormSectionContainer
            numberSection={4}
            badgeColor={theme}
            title={
              t("profile.completeProfile.personalInformation") ??
              "Personal info"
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
            <TextField
              required
              theme={theme}
              label={t("profile.signUp.username") ?? "Username"}
              labelId={"label-username-textfield"}
              name={"input-username"}
              value={username}
              onChange={setUsername}
              customValidation={validateUsername}
            />
            <sc.InlineContainer>
              <DatePicker value={birthDate} onChange={setBirthDate} />
              <Switch
                value={showBithdate}
                onValueChange={setShowBithdate}
                text={
                  t("profile.completeProfile.showInformationInProfile") ??
                  "Show this information in my Profile"
                }
              />
            </sc.InlineContainer>
            <sc.InlineContainer>
              <DropDown
                theme={theme}
                label={"Gender"}
                options={genderOptions}
                value={gender}
                labelId={"gender"}
                name={t("profile.completeProfile.gender") ?? "Gender"}
                onChange={setGender}
              />
              <Switch
                value={showGender}
                onValueChange={setShowGender}
                text={
                  t("profile.completeProfile.showInformationInProfile") ??
                  "Show this information in my Profile"
                }
              />
            </sc.InlineContainer>
            <sc.InlineContainer>
              <DropDown
                withCustomInput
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
              <Switch
                value={showCountry}
                onValueChange={setShowCountry}
                text={
                  t("profile.completeProfile.showInformationInProfile") ??
                  "Show this information in my Profile"
                }
              />
            </sc.InlineContainer>

            <sc.InlineContainer>
              <View>
                <TextField
                  theme={theme}
                  label={t("profile.signUp.zipCode") ?? "Zip code"}
                  labelId={"label-postcode-textfield"}
                  name={"input-postcode"}
                  value={postcode}
                  onChange={setPostcode}
                  type="number"
                />
                <TextField
                  theme={theme}
                  label={t("profile.signUp.city") ?? "City"}
                  labelId={"label-city-textfield"}
                  name={"input-city"}
                  value={city}
                  onChange={setCity}
                />
              </View>
              <Switch
                value={showCity}
                onValueChange={setShowCity}
                text={
                  t("profile.completeProfile.showInformationInProfile") ??
                  "Show this information in my Profile"
                }
              />
            </sc.InlineContainer>
            <TextField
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
};
