import styled from "styled-components";

export const Layout = styled.div`
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  gap: ${({ theme }) => theme.primitives.layout.spacing[24]}px;
  align-items: start;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
`;

export const ItemCell = styled.span`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[8]}px;
`;

export const Total = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.title.medium.semibold};
`;
