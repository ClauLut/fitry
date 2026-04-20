import * as React from "react";
import { FunctionComponent } from "react";
import {
  InfoHeaderText,
  InfoMessages,
  InfoHeader,
  InfoMessagesText,
  InfoMessageType,
} from "@monorepo/common/util/InformationMessages";
import { ModalStyle } from "../modal/Modal";

import { RootStackParamList } from "@monorepo/common/router/RootStackParamList";
import { useNavigator } from "@monorepo/common/router/useNavigator";

export type InformationMessageProps = {
  type: InfoMessageType;
  header?: InfoHeaderText;
  message: InfoMessagesText;
  buttonTextInfo: string;
  to: keyof RootStackParamList;
};

export const InformationMessage: FunctionComponent<InformationMessageProps> = ({
  type,
  message,
  header,
  buttonTextInfo,
  to,
}: InformationMessageProps) => {
  const navigator = useNavigator();
  return (
    <ModalStyle
      infoModal={true}
      okCancelModal={false}
      deleteCancelModal={false}
      title={header ? InfoHeader[header] : undefined}
      buttonTextInfo={buttonTextInfo}
      onClickButton={() => navigator.navigate(to)}
      body={InfoMessages[message]}
      onOutsideclick={() => console.log("Error Message Modal")}
    />
  );
};
