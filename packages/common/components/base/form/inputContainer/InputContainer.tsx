import { ColorCollections, Colors, Themes } from "@monorepo/common/util/Colors";
import {
  InputElementProps,
  InputStyleState,
  ValidationErrors,
} from "@monorepo/common/util/Types";
import * as React from "react";
import { ToolTip } from "@monorepo/common/components/base/tooltip/ToolTip";
import * as sc from "./InputContainer.sc";
import { MandatoryIcon } from "./MandatoryIcon";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";
import { useTranslation } from "react-i18next";

export type InputContainerProps = React.PropsWithChildren<{
  id?: string;
  forId: string;
  label: string;
  theme?: Themes;
  ariaRole?: React.AriaRole;
  dirty?: boolean;
  validationErrors?: ValidationErrors;
  hasContent: boolean;
  state: InputStyleState;
  labelHidden?: boolean;
  hideErrorMessage?: boolean;
}> &
  InputElementProps;

export const InputContainer = React.forwardRef<any, InputContainerProps>(
  (
    {
      forId,
      children,
      validationErrors,
      ariaRole,
      labelHidden,
      hideErrorMessage,
      ...props
    }: InputContainerProps,
    forwardedRef
  ) => {
    const { t } = useTranslation();
    const showErrors = props.dirty && (validationErrors?.length ?? 0) > 0;
    const themeName = props.theme ?? "lila";
    const fillIconColor = showErrors
      ? Colors.WarningRed
      : props.state == "blur"
      ? Colors.Grey400
      : ColorCollections[themeName]._text;

    const passwordError =
      validationErrors && validationErrors[0]?.error === "PASSWORD";
    const [showToolTip, setShowToolTip] = React.useState(false);

    return (
      <sc.StyledRoot ref={forwardedRef} role={ariaRole} id={props.id}>
        <sc.StyledLabel
          state={props.state}
          hasContent={props.hasContent}
          aria-label={props.label}
          theme={themeName}
          forId={forId}
          hidden={labelHidden}
          id={
            /*TODO: implement generating id and pass to labelId of children */ "label-" +
            props.name
          }
        >
          {props.required && (
            <sc.StyledMandatoryIconContainer>
              <MandatoryIcon fill={fillIconColor} />
            </sc.StyledMandatoryIconContainer>
          )}
          {props.label}
        </sc.StyledLabel>
        {children}
        <sc.ErrorContainer hideErrorMessage={hideErrorMessage}>
          {showErrors && validationErrors && (
            <sc.StyledTextFormat
              type="smallRegular"
              customColor={Colors.WarningRed}
            >
              {validationErrors[0]?.errorMessage}
            </sc.StyledTextFormat>
          )}
          {showErrors && validationErrors && passwordError && (
            <ToolTip
              show={showToolTip}
              onOutsideclick={() => setShowToolTip(false)}
              onClick={() => setShowToolTip(!showToolTip)}
              size={"base"}
              type={"primary"}
            >
              <TextFormat type="smallBold">
                {t("common.passwordRequirements.title") ??
                  "Password requirements: "}
              </TextFormat>
              <TextFormat>
                {t("common.passwordRequirements.minLength") ??
                  "- min. length of 8 characters"}
              </TextFormat>
              <TextFormat>
                {t("common.passwordRequirements.minOneLowerCase") ??
                  "- min. one lowercase"}
              </TextFormat>
              <TextFormat>
                {t("common.passwordRequirements.minOneUpperCase") ??
                  "- min. one uppercase"}
              </TextFormat>
              <TextFormat>
                {t("common.passwordRequirements.minOneNumber") ??
                  "- min. one number"}
              </TextFormat>
              <TextFormat>
                {t("common.passwordRequirements.minOneSymbol") ??
                  "- min. one symbol"}
              </TextFormat>
            </ToolTip>
          )}
        </sc.ErrorContainer>
      </sc.StyledRoot>
    );
  }
);
