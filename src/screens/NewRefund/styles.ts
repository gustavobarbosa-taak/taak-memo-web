import styled from "styled-components";

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
  max-width: 800px;
`;

export const Fields = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const DrawerFields = styled.div`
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
