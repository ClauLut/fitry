import styled from "styled-components";
import { View } from "@monorepo/common/components/essentials/view/View";
import { Colors } from "@monorepo/common/util/Colors";
import { BORDER_RADIUS_CONTAINER } from "@monorepo/common/util/Styles";
import { Button } from "@monorepo/common/components/essentials/button/Button";
import { Image } from "@monorepo/common/components/essentials/image/Image";
import { IconButton } from "../../iconButton/IconButton";



export const ButtonContainer = styled(View)`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 16px;
`;

export const UploadContainer = styled(View)`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    justify-content: center;
    width: 90%;
    height: 200px;
    border: 2px dotted ${Colors.Grey200};
    border-radius: ${BORDER_RADIUS_CONTAINER}; 
    cursor: pointer;
`;



export const ImageContainer = styled(View)`
    width: 90%;
    height: 200px;
    border: 2px dotted ${Colors.Grey200};
    border-radius: ${BORDER_RADIUS_CONTAINER}; 
    position: relative;
    overflow: hidden;
`;

export const StyledImage = styled(Image)`
    display: inline;
    margin: 0 auto;
    height: 100%;
    min-width: 100%;
    object-fit: contain;
`;

export const StyledIconButton = styled(IconButton)`
    position: absolute;
    right: 5px;
    top: 5px;
`;
