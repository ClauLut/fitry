import styled from "styled-components";
import { Colors } from "@monorepo/common/util/Colors";
import { Link } from "@monorepo/common/components/essentials/link/Link";
import { View } from "@monorepo/common/components/essentials/view/View";

export const StyledBreadcrumb = styled(View)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  cursor: pointer;
  text-decoration: none;
  color: ${Colors.Black};
`;

type StyledLinkProps = {
  underlined: boolean
}

export const StyledLink = styled(Link)<StyledLinkProps>`
    font-family: "Inter";
    font-weight: 400;
    font-size: 12px;
    line-height: 18px;
    ${props => props.underlined && "text-decoration: underline;"}
`;

