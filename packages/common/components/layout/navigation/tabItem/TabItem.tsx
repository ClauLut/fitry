import * as React from "react";
import { TabScreen } from "@monorepo/common/router/NavigationRouterType";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";

export type TabItemProps = {
  screen: TabScreen;
  activeRoute: keyof RootStackParamList;
  onClick: (route: keyof RootStackParamList) => void;
};

export const TabItem: React.FunctionComponent<TabItemProps> = ({}) => {
  return <></>;
};
