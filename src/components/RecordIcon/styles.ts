import styled from "styled-components";

export const Square = styled.span<{ $color: string; $size: number }>`
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ theme }) => theme.primitives.shape.borderRadius[8]}px;
  background: ${({ $color }) => $color};
  color: #ffffff;
`;
