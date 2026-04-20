import * as React from "react";
import * as sc from "./ScrollView.sc";

export const ScrollView: React.FunctionComponent = ({ children }) => {
  return <sc.StyledView>{children}</sc.StyledView>;
};
