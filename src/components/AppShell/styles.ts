import styled from "styled-components";

export const Shell = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.color.surface.base.subdued};
`;

export const Nav = styled.div`
  position: sticky;
  top: 0;
  height: 100vh;
  flex-shrink: 0;
`;

export const Brand = styled.img`
  display: block;
  width: 24px;
  height: 26px;
`;

export const Main = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
`;

export const Content = styled.main`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.primitives.layout.spacing[32]}px;
`;
