import styled from "styled-components";

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[8]}px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Option = styled.button`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  width: 100%;
  padding: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  border: ${({ theme }) => theme.primitives.shape.borderWidth[1]}px solid ${({ theme }) => theme.color.border.neutral.subtle};
  border-radius: ${({ theme }) => theme.primitives.shape.borderRadius[12]}px;
  background: transparent;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  text-align: start;
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.color.surface.base.subdued};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.focusRing.default};
  }
`;

export const Texts = styled.span`
  display: flex;
  flex: 1;
  flex-direction: column;
`;

export const Label = styled.span`
  ${({ theme }) => theme.typography.body.medium.semibold};
`;

export const Hint = styled.span`
  color: ${({ theme }) => theme.color.onSurface.core.medium};
  ${({ theme }) => theme.typography.body.small.regular};
`;
