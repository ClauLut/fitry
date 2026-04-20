import * as React from "react";
import { BadgeType } from "@monorepo/common/components/base/badge/BadgeType";
import { Badge } from "@monorepo/common/components/base/badge/Badge";

import * as sc from "./FormSectionContainer.sc";
import { TextFormat } from "@monorepo/common/components/base/textFormat/TextFormat";

type FormSectionContainerProps = React.PropsWithChildren<{
  numberSection: number;
  badgeColor: BadgeType;
  title?: string;
}>;

export const FormSectionContainer: React.FunctionComponent<
  FormSectionContainerProps
> = ({
  children,
  numberSection,
  badgeColor,
  title,
}: FormSectionContainerProps) => {
  return (
    <sc.StyledRoot>
      <sc.InlineContainer hasTitle={!!title}>
        <Badge text={numberSection.toString()} type={badgeColor} isSmall />
        {title && <TextFormat type="body1Bold">{title}</TextFormat>}
      </sc.InlineContainer>
      {children}
    </sc.StyledRoot>
  );
};
