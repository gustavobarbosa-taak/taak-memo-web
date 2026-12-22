import styled from "styled-components";

export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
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

export const Week = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: ${({ theme }) => theme.primitives.layout.spacing[8]}px;
`;

export const Day = styled.button<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[4]}px;
  padding: ${({ theme }) => theme.primitives.layout.spacing[12]}px 0;
  border: none;
  border-radius: ${({ theme }) => theme.primitives.shape.borderRadius[12]}px;
  background: ${({ theme, $selected }) => ($selected ? theme.color.brand.primary.core : theme.color.surface.base.default)};
  color: ${({ theme, $selected }) => ($selected ? theme.color.onSurface.inverse.high : theme.color.onSurface.core.high)};
  cursor: pointer;

  &:disabled {
    opacity: ${({ theme }) => theme.opacity.disabled};
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.focusRing.default};
  }
`;

export const Weekday = styled.span`
  ${({ theme }) => theme.typography.label.medium.regular};
  opacity: 0.8;
`;

export const DayNumber = styled.span`
  ${({ theme }) => theme.typography.title.medium.semibold};
`;

export const DayTitle = styled.h2`
  margin: ${({ theme }) => theme.primitives.layout.spacing[8]}px 0 0;
  color: ${({ theme }) => theme.color.onSurface.core.high};
  ${({ theme }) => theme.typography.title.small.semibold};
`;

export const ProjectRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
`;

export const ProjectName = styled.span`
  flex: 1;
`;

export const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.onSurface.core.medium};
  ${({ theme }) => theme.typography.body.small.regular};
`;

export const Breakdown = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[12]}px;
  margin: 0;
  padding: 0;
  list-style: none;
`;
