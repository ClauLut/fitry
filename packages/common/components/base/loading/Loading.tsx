import * as React from "react";
import { ImageDefinitions } from "@monorepo/common/util/Icons";

import * as sc from "./Loading.sc";
import { useTranslation } from "react-i18next";

export const Loading: React.FunctionComponent<{ saving?: boolean }> = ({
  saving = false,
}) => {
  const { t } = useTranslation();
  return (
    <sc.LoadingContainer>
      <sc.ImageContainer>
        <sc.LoadingImage
          alt={"loading-image"}
          src={ImageDefinitions.loadingImage}
        />
      </sc.ImageContainer>
      <sc.LoadingText>
        {saving
          ? t("main.loadingMessages.saving") ?? "Saving..."
          : t("main.loadingMessages.loading") ?? "Loading..."}
      </sc.LoadingText>
    </sc.LoadingContainer>
  );
};
