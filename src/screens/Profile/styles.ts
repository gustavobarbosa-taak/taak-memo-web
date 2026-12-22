import styled from "styled-components";

export const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[16]}px;
  max-width: 640px;
`;

export const Settings = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Setting = styled.button<{ $danger?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  width: 100%;
  padding: ${({ theme }) => theme.primitives.layout.spacing[12]}px ${({ theme }) => theme.primitives.layout.spacing[8]}px;
  border: none;
  border-radius: ${({ theme }) => theme.primitives.shape.borderRadius[8]}px;
  background: transparent;
  color: ${({ theme, $danger }) => ($danger ? theme.color.onSurface.feedback.error.high : theme.color.onSurface.core.high)};
  text-align: start;
  cursor: pointer;
  ${({ theme }) => theme.typography.body.medium.medium};

  &:hover {
    background: ${({ theme }) => theme.color.surface.base.subdued};
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.focusRing.default};
  }
`;

export const SettingLabel = styled.span`
  flex: 1;
`;
