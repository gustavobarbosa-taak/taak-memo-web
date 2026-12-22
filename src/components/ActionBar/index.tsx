import styled from "styled-components";

const ActionBar = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.primitives.layout.spacing[8]}px;
`;

export default ActionBar;
