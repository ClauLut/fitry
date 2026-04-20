import * as React from "react";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./Tabset.sc";
import { Colors } from "@monorepo/common/util/Colors";

export type Tab = {
  name: string;
};

export type TabsetProps = {
  tabs: Tab[];
  setActiveTab: (tabIndex: number) => void;
  active: number;
  color?: string;
  textColor?: string;
};

export const Tabset: React.FunctionComponent<TabsetProps> = ({
  tabs,
  active,
  setActiveTab,
  color,
  ...props
}) => {
  return (
    <sc.TabsetContainer>
      {tabs.map((tab, index) => {
        return (
          <sc.TabContainer onClick={() => setActiveTab(index)} key={index}>
            <TextFormat
              customColor={
                index == active
                  ? props.textColor ?? Colors.White
                  : Colors.Grey500
              }
            >
              {tab.name}
            </TextFormat>
          </sc.TabContainer>
        );
      })}
      <sc.SlidingTab
        color={color ?? Colors.Grey300}
        activeTabIndex={active != 0 ? active * 100 : 0}
      />
    </sc.TabsetContainer>
  );
};
