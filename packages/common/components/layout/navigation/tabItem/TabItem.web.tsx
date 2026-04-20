import * as React from "react";
import { TabScreen } from "@monorepo/common/router/NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";

import * as sc from "./TabItem.sc";
import { Colors } from "@monorepo/common/util/Colors";
import { useTranslation } from "react-i18next";

export type TabItemProps = {
  screen: TabScreen;
  activeRoute: keyof RootStackParamList;
  onClick: (route: keyof RootStackParamList) => void;
};

export const TabItem: React.FunctionComponent<TabItemProps> = ({
  screen,
  activeRoute,
  onClick,
}) => {
  const isActive = screen.name == activeRoute;
  const { t } = useTranslation();

  return (
    <sc.TabContainer
      isActive={isActive}
      backgroundColor={screen.colorCollection._background}
    >
      <sc.TouchableTabContainer
        onClick={() => {
          onClick(screen.name);
        }}
      >
        <sc.IconContainer>
          <Icon type={isActive ? screen.icon.active : screen.icon.inactive} />
        </sc.IconContainer>
        <sc.TextContainer isActive={isActive}>
          <TextFormat
            type="body1Bold"
            customColor={
              isActive ? screen.colorCollection._text : Colors.Grey300
            }
          >
            {t(`main.navigation.${screen.name}`) ?? screen.name}
          </TextFormat>
        </sc.TextContainer>
      </sc.TouchableTabContainer>
      <sc.ColoredBackground
        isActive={isActive}
        backgroundColor={screen.colorCollection._background}
      />
    </sc.TabContainer>
  );
};
