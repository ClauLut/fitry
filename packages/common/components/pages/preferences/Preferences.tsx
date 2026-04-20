import { DropDown } from "@monorepo/common/components/base/form/dropDown/DropDown";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { OptionType } from "@monorepo/common/components/essentials/select/SelectType";
import i18n from "@monorepo/common/i18n/i18n";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useClient } from "react-supabase";
import { RouterContext } from "../../../router/RouteContainer";
import { CancelButton } from "../../base/cancelButton/CancelButton";
import { ModalStyle } from "../../base/modal/Modal";
import { PrimaryButton } from "../../base/primaryButton/PrimaryButton";

const LanguageOptions: Array<OptionType> = [
  {
    value: "en",
    label: i18n.t("profile.settings.english") ?? "English",
  },
  {
    value: "de",
    label: i18n.t("profile.settings.german") ?? "German",
  },
];

export const Preferences: React.FunctionComponent = () => {
  const client = useClient();
  const { user } = React.useContext(RouterContext);
  const { t } = useTranslation();
  const { i18n } = useTranslation("settings");
  const [language, setLanguage] = React.useState<string>("");
  //TODO: language einfügen von user oder die aktuelle einfügen von Browser
  const titlePreferences = t("profile.settings.preferences") ?? "Preferences";
  const labelLanguage =
    t("profile.settings.chooseLanguage") ?? "Choose Language";
  const saveButton = t("main.elements.save") ?? "Save";
  const getUserLanguage = () => window.navigator.language;
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    client
      .from("user")
      .select("*")
      .eq("user_uid", user?.user_uid)
      .then((res) => {
        if (res.data) {
          const languageOption = LanguageOptions.find(
            (language) => language.value == res.data[0].language
          );
          if (languageOption) {
            setLanguage(languageOption.value);
          }
        }
      });
  }, []);

  const handleSave = () => {
    //TODO: Icon anpassen bei CardSetting
    if (language != "") {
      client
        .from("user")
        .update({ language: language })
        .eq("user_uid", user?.user_uid)
        .select("*")
        .then((res) => {
          if (res.data) {
            setSuccess(true);
            i18n.changeLanguage(language);
          } else if (res.error) {
            setError(true);
          }
        });
    }
  };
  return (
    <>
      <CancelButton to="Settings" bgColorButton="Green300" />
      {error && (
        <ModalStyle
          title={t("training.sharePlan.sorry") ?? "Sorry"}
          body={
            t("main.errorMessages.errorOccured") ??
            "Unfortunately an error occurred. Please try again later."
          }
          buttonTextInfo={t("main.elements.close") ?? "Close"}
          onClickButton={() => setError(false)}
          infoModal
        />
      )}
      {success && (
        <ModalStyle
          body={
            t("main.successMessages.dataSaved") ??
            "Your changes have been successfully saved to the database."
          }
          buttonTextInfo={t("main.elements.close") ?? "Close"}
          onClickButton={() => setSuccess(false)}
          infoModal
        />
      )}
      <TextFormat type="title">{titlePreferences}</TextFormat>
      <DropDown
        label={labelLanguage}
        options={LanguageOptions}
        value={language}
        labelId={"choose-language"}
        name={"choose-language"}
        onChange={setLanguage}
        theme="green"
      />
      <PrimaryButton
        text={saveButton}
        onClick={handleSave}
        theme={"green"}
        size="md"
        type="primary"
        disabled={language == "" ? true : false}
      />
    </>
  );
};
