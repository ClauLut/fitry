import React, { FunctionComponent, ReactFragment, useState } from "react";
import { Image as NativeImage } from "react-native";
import { TextFormat } from "../../base/textFormat/TextFormat";
import { ImageProps } from "./ImageProps";

export const Image: FunctionComponent<ImageProps> = ({
  style,
  src,
  alt,
}: ImageProps) => {
  const [error, setError] = useState(false);

  const onError = () => {
    setError(true);
  };

  const component = src as ReactFragment;

  if (error) {
    return <TextFormat type={"body1Regular"}>{alt}</TextFormat>;
  } else {
    return (
      <>
        {/* @ts-ignore*/}
        <NativeImage style={style} source={src} onError={onError} />
      </>
    );
  }
};
