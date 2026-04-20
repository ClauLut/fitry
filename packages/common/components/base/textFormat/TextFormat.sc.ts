import styled from "styled-components";
import { TypographyType } from "../../../util/Typography";
import { Text } from "../../essentials/text/Text";


export const StyledText = styled(Text)<TypographyType>`
  font-family: "inter", sans serif;
  font-size: ${props => props.fontsize};
  font-weight: ${props => props.fontweight};
  margin-block: ${props => props.marginBlock}px;
  text-transform: ${props => props.texttransform};
  letter-spacing: ${props => props.letterspacing};
  color: ${props => props.color};
  opacity: ${props => props.opacity};
  ${props => props.textDecoration && `text-decoration: ${props.textDecoration};`}

  @media (min-width: 1140px) {
    font-size: ${props => props.fontsizeWeb};
  }
`;
