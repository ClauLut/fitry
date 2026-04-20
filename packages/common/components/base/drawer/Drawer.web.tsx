import * as React from "react";
import * as sc from "./Drawer.sc";
import { useOutsideClick } from "@monorepo/common/util/hooks/useOutsideClick";
import { ContainerPosition } from "./DrawerType";

export type DrawerPropsWeb = React.PropsWithChildren<{
  isOpen: boolean;
  onOutsideclick: () => void;
  position?: ContainerPosition;
  backgroundColor?: string;
  containerHeight?: number;
  containerWidth?: number;
}>;

const getContainerComponent = (position?: ContainerPosition) => {
  switch (position) {
    case ContainerPosition.Bottom:
      return sc.ContainerBottom;
    case ContainerPosition.Left:
      return sc.ContainerLeft;
    case ContainerPosition.Right:
      return sc.ContainerRight;
    case ContainerPosition.Top:
      return sc.ContainerTop;
  }

  return sc.ContainerLeft;
};

export const Drawer: React.FunctionComponent<DrawerPropsWeb> = ({
  isOpen,
  onOutsideclick,
  position,
  containerHeight = 1,
  containerWidth = 1,
  children,
}) => {
  const drawerRef = React.useRef();
  useOutsideClick(drawerRef, [onOutsideclick]);

  const ContainerComponent = getContainerComponent(position);

  return (
    <sc.Root>
      {isOpen && <sc.Backdrop />}
      <ContainerComponent
        ref={drawerRef}
        isOpen={isOpen}
        position={position}
        containerHeight={containerHeight}
        containerWidth={containerWidth}
      >
        {children}
      </ContainerComponent>
    </sc.Root>
  );
};
