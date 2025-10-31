import styled from "styled-components";
import { type ReactNode } from "react";

export const IconWrapper = styled.button<{ $count?: number }>`
  position: relative;
  inline-size: 38px;
  block-size: 38px;
  border: 0;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.product.purpleDark};
  color: ${({ theme }) => theme.colors.base.white};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: ${({ theme }) => theme.colors.product.purple};
  }
  &::after {
    content: attr(data-count);
    display: ${({ $count }) => ($count && $count > 0 ? "grid" : "none")};
    place-items: center;
    position: absolute;
    inset-block-start: -8px;
    inset-inline-end: -8px;
    min-inline-size: 20px;
    block-size: 20px;
    padding: 0 4px;
    border-radius: ${({ theme }) => theme.radii.full};
    background: ${({ theme }) => theme.colors.product.yellowDark};
    color: ${({ theme }) => theme.colors.base.white};
    font: 700 12px/1 ${({ theme }) => theme.fonts.body};
  }
`;

export function IconButtonWithBadge({
  count = 0,
  children,
  ...rest
}: {
  count?: number;
  children: ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <IconWrapper $count={count} data-count={count} aria-label="cart" {...rest}>
      {children}
    </IconWrapper>
  );
}
