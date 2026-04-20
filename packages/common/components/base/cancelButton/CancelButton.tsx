import { useNavigator } from "@monorepo/common/router/useNavigator";
import * as React from "react";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { Colors, ColorType } from "../../../util/Colors";
import { TextFormat } from "../textFormat/TextFormat";
import * as sc from "./CancelButton.sc";
import { useTranslation } from "react-i18next";

export type CancelButtonProps = {
  to?: keyof RootStackParamList;
  params?: Object;
  withoutText?: boolean;
  bgColorButton?: ColorType;
  onClickAction?: () => void;
  useBackText?: boolean;
};

export const CancelButton: React.FunctionComponent<CancelButtonProps> = ({
  to,
  params,
  withoutText,
  bgColorButton,
  onClickAction,
  useBackText,
}: CancelButtonProps) => {
  const navigator = useNavigator();
  const { t } = useTranslation();

  const handleClick = () => {
    if (onClickAction) {
      onClickAction();
    } else if (to) {
      navigator.navigate(to, params);
    } else {
      navigator.navigateBack();
    }
  };
  return (
    <sc.StyledButton onClick={handleClick}>
      {!bgColorButton && <sc.StyledIcon type="chevronLeft" size="xs" />}
      {bgColorButton && (
        <sc.StyledView bgColor={Colors[bgColorButton]}>
          <sc.StyledIcon type="chevronLeft" size="xs" />
        </sc.StyledView>
      )}
      {!withoutText && (
        <TextFormat marginBlock={0} type="smallRegular">
          {useBackText
            ? t("main.elements.back") ?? "Back"
            : t("main.elements.cancel") ?? "Cancel"}
        </TextFormat>
      )}
    </sc.StyledButton>
  );
};
