import { TouchableOpacity } from "@monorepo/common/components/essentials/touchableOpacity/TouchableOpacity";
import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";

export type TabsetProps = {
  color: string;
  activeTabIndex: number;
};

export const TabsetContainer = styled(View)`
  padding: 4px;
  border-radius: 20px;
  background-color: ${Colors.Grey100};
  display: flex;
  align-items: center;
  width: fit-content;
  position: relative;
`;

export const TabContainer = styled(TouchableOpacity)`
  padding-inline: 16px;
  width: 100px;
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 1;
`;

export const SlidingTab = styled(View)<TabsetProps>`
  width: 100px;
  height: 50px;
  position: absolute;
  border-radius: 15px;
  background-color: ${(props) => props.color};
  display: flex;
  transform: translateX(${(props) => props.activeTabIndex}%);
  transition: 0.2s ease-in;
`;
