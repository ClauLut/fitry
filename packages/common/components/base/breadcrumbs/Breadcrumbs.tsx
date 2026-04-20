import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import * as React from "react";
import { CancelButton } from "../cancelButton/CancelButton";
import * as sc from "./Breadcrumbs.sc";

export type BreadcrumbItemProps = {
  label: string;
  link?: {
    linkTo: keyof RootStackParamList;
    params?: Object;
  };
};
export type BreadcrumbProps = {
  items: Array<BreadcrumbItemProps>;
};

export const Breadcrumbs: React.FunctionComponent<BreadcrumbProps> = ({
  items,
}) => {
  const lastItemIndex = items.length - 1;
  const secondToLastItem = items[lastItemIndex - 1];
  return (
    <sc.StyledBreadcrumb>
      {secondToLastItem && (
        <CancelButton
          withoutText
          bgColorButton={"Lila100"}
          to={secondToLastItem.link?.linkTo ?? "Training"}
          params={secondToLastItem.link?.params}
        />
      )}
      {items.map((item, index) => {
        if (item && item != null) {
          const isUnderlined = index == lastItemIndex ? true : false;
          if (item.link) {
            return (
              <sc.StyledLink
                underlined={isUnderlined}
                key={"breadcrumb-" + index}
                to={item.link.linkTo}
                params={item.link.params}
                text={
                  index != items.length - 1 ? item.label + " /" : item.label
                }
                withATag
              />
            );
          } else {
            return (
              <sc.StyledLink
                underlined={isUnderlined}
                key={"breadcrumb-" + index}
                text={
                  index != items.length - 1 ? item.label + " /" : item.label
                }
                withATag
              />
            );
          }
        }
      })}
    </sc.StyledBreadcrumb>
  );
};
