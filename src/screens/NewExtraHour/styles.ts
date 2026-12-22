import styled from "styled-components";

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
  max-width: 800px;
`;

export const Entry = styled.div`
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr 2fr auto;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  align-items: end;

  @media (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const Entries = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
`;

export const Total = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.title.medium.semibold};
`;
