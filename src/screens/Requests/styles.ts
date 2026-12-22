import styled from "styled-components";

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
`;

export const TitleCell = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.body.small.medium};

  &:hover {
    text-decoration: underline;
  }
`;
