import { ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

export type ImageProps = {
    src: ImageSourcePropType | string,
    alt: string,
    style?: StyleProp<ImageStyle>,
};
