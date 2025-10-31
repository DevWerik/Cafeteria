import styled from "styled-components";

export const Tag = styled.span`
  display: inline-grid;
  place-items: center;
  padding: 4px 8px;
  border-radius: ${({ theme }) => theme.radii.full};
  font: 700 10px/1 ${({ theme }) => theme.fonts.body};
  text-transform: uppercase;
  background: ${({ theme }) => theme.colors.product.yellowLight};
  color: ${({ theme }) => theme.colors.product.yellowDark};
`;
