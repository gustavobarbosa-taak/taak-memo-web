import styled from "styled-components";

export const List = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px ${({ theme }) => theme.primitives.layout.spacing[24]}px;
  margin: 0;
`;

export const Term = styled.dt`
  color: ${({ theme }) => theme.color.onSurface.core.medium};
  ${({ theme }) => theme.typography.body.small.regular};
`;

export const Value = styled.dd`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.body.small.medium};
`;
