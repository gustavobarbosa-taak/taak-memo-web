import styled from "styled-components";

export const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
  margin-bottom: ${({ theme }) => theme.primitives.layout.spacing[24]}px;
`;

export const Texts = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[4]}px;
`;

export const Title = styled.h1`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.headline.small.semibold};
`;

export const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.medium};
  ${({ theme }) => theme.typography.body.medium.regular};
`;

export const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.primitives.layout.spacing[8]}px;
`;
