import styled from "styled-components";

import { memoColors } from "@/theme";

export const Page = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  background: ${memoColors.loginBackground};

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const Art = styled.div`
  position: relative;
  background: url("/brand/login-tiles.png") center / cover no-repeat;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const Panel = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${({ theme }) => theme.primitives.layout.spacing[48]}px;
  color: #ffffff;
`;

export const Logo = styled.img`
  width: 110px;
  height: 45px;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.primitives.layout.spacing[24]}px;
  max-width: 420px;
`;

export const Title = styled.h1`
  margin: 0;
  ${({ theme }) => theme.typography.display.small.medium};
`;

export const Subtitle = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.72);
  ${({ theme }) => theme.typography.body.large.regular};
`;

export const Terms = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.6);
  ${({ theme }) => theme.typography.body.small.regular};

  a {
    color: #ffffff;
    text-decoration: underline;
  }
`;

export const PoweredBy = styled.img`
  align-self: flex-start;
  height: 16px;
`;
