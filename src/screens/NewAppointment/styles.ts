import styled from "styled-components";

export const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
  max-width: 640px;
`;

export const Fields = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;

  > :last-child {
    grid-column: 1 / -1;
  }
`;
