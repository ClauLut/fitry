import React from "react";
import styled from "styled-components";
import { RootStackParamList } from "../../../router/RootStackParamList";
import { useNavigator } from "../../../router/useNavigator";
import { StylePropWeb } from "../../../util/StyleProps";
import { TextFormat } from "../../base/textFormat/TextFormat";
import { Button } from "../button/Button";
import { LinkProps } from "./LinkType";

export const StyledATag = styled.a`
  background: none;
  border: none;
  cursor: pointer;
`;

type LinkPropsWithStyles = LinkProps & StylePropWeb;

export const Link = ({ to, params, ...props }: LinkPropsWithStyles) => {
  const { navigate, navigateBack, navigateWithUrlParams } = useNavigator();

  const navigateTo = () => {
    if (props.urlParamsId && to) {
      navigateWithUrlParams(
        to as keyof RootStackParamList,
        props.urlParamsId,
        params
      );
    } else if (to === "back") {
      navigateBack();
    } else if (to) {
      navigate(to, params);
    }
  };

  return (
    <>
      {props.withATag && (
        <StyledATag onClick={navigateTo} className={props.className}>
          {props.text && <TextFormat>{props.text}</TextFormat>}
          {props.children}
        </StyledATag>
      )}
      {!props.withATag && <Button onClick={navigateTo} {...props} />}
    </>
  );
};
