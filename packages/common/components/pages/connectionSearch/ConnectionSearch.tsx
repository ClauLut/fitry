import { CancelButton } from "@monorepo/common/components/base/cancelButton/CancelButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Colors } from "@monorepo/common/util/Colors";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { Tabset } from "../../base/tabset/Tabset";
import * as sc from "./ConnectionSearch.sc";
import { UserSearch } from "./UserSearch";
import { GymGroupSearch } from "./GymGroupSearch";

export const ConnectionSearch: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const tabs = [{ name: "FitFriends" }, { name: "GymGroups" }];
  const [activeTab, setActiveTab] = React.useState<number>(0);

  return (
    <sc.StyledRoot>
      <CancelButton
        to="Community"
        withoutText={true}
        bgColorButton="Yellow300"
      />
      <TextFormat type={"body1Bold"}>
        {t("community.searchForConnections")}
      </TextFormat>
      <Tabset
        tabs={tabs}
        active={activeTab}
        setActiveTab={setActiveTab}
        color={Colors.Yellow500}
        textColor={Colors.Grey500}
      />
      {activeTab == 0 && <UserSearch />}
      {activeTab == 1 && <GymGroupSearch />}
    </sc.StyledRoot>
  );
};
