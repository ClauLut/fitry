import { PrimaryButton } from "@monorepo/common/components/base/primaryButton/PrimaryButton";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import * as React from "react";
import { Themes } from "../../../util/Colors";
import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import * as sc from "./Modal.sc";
import { useTranslation } from "react-i18next";

export type ModalProps = {
  okCancelModal?: boolean;
  deleteCancelModal?: boolean;
  infoModal?: boolean;
  title?: string;
  body: string;
  onClickCancel?: () => void;
  buttonTextInfo?: string;
  onOutsideclick?: () => void;
  onClickButton?: () => void;
  theme?: Themes;
};

export const ModalStyle: React.FunctionComponent<ModalProps> = ({
  title,
  body,
  okCancelModal,
  deleteCancelModal,
  infoModal,
  buttonTextInfo,
  theme,
  onClickButton,
  onOutsideclick,
  onClickCancel,
}: ModalProps) => {
  const modalRef = React.useRef();
  const backgroundRef = React.useRef();
  const { t } = useTranslation();
  const textCancel = t("main.elements.cancel") ?? "Cancel";
  const textOkey = t("main.elements.okey") ?? "Okey";
  const textDelete = t("main.elements.delete") ?? "Delete";

  onOutsideclick &&
    useOutsideClick(modalRef, [onOutsideclick], [backgroundRef]);

  return (
    <sc.StyledBackground ref={backgroundRef}>
      <sc.StyledContainer ref={modalRef}>
        <sc.StyledTextContainer>
          <TextFormat type={"subheading1Regular"} marginBlock={0}>
            {title}
          </TextFormat>
          <TextFormat type={"body2Light"}>{body}</TextFormat>
        </sc.StyledTextContainer>
        {infoModal && (
          <sc.StyledInfoContainer>
            {buttonTextInfo && (
              <PrimaryButton
                theme={theme ?? "lila"}
                text={buttonTextInfo}
                type={"primary"}
                size={"md"}
                onClick={onClickButton}
              />
            )}
          </sc.StyledInfoContainer>
        )}

        {okCancelModal && (
          <sc.StyledButtonContainer>
            <PrimaryButton
              theme={"lila"}
              text={textOkey}
              type={"primary"}
              size={"md"}
              onClick={onClickButton}
            />
            <PrimaryButton
              theme={"lila"}
              text={textCancel}
              type={"secondary"}
              size={"md"}
            />
          </sc.StyledButtonContainer>
        )}
        {deleteCancelModal && (
          <sc.StyledButtonContainer>
            <PrimaryButton
              theme={"yellow"}
              text={textDelete}
              type={"warning"}
              size={"sm"}
              onClick={onClickButton}
            />
            <PrimaryButton
              theme={"lila"}
              text={textCancel}
              type={"secondary"}
              size={"sm"}
              onClick={onClickCancel}
            />
          </sc.StyledButtonContainer>
        )}
      </sc.StyledContainer>
    </sc.StyledBackground>
  );
};
