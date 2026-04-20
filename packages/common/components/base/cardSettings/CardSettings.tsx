import * as React from "react";
import { Icon } from "@monorepo/common/components/essentials/icon/Icon";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import * as sc from "./CardSettings.sc";
import { IconType } from "@monorepo/common/util/Icons";
import { RootStackParamList } from "../../../router/RootStackParamList";

export type CardSettingsProps = {
  icon: IconType;
  text: string;
  to: keyof RootStackParamList;
};

export const CardSettings: React.FunctionComponent<CardSettingsProps> = ({
  icon,
  text,
  to,
}) => {
  return (
    <sc.StyledLink to={to}>
      <sc.CardContainer>
        <sc.StyledLeftContainer>
          <sc.StyledImageContainer>
            <Icon type={icon} />
          </sc.StyledImageContainer>
          <sc.StyledTextContainer>
            <TextFormat type="body2Regular">{text}</TextFormat>
          </sc.StyledTextContainer>
        </sc.StyledLeftContainer>
        <Icon type={"chevronRightGrey200"} />
      </sc.CardContainer>
    </sc.StyledLink>
  );
};
