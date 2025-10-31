// src/components/Button.tsx
import styled, { css } from "styled-components";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "icon";
type Size = "md" | "sm";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loading?: boolean;
}

const sizes = {
  md: css`
    block-size: 46px;
    padding: 0 16px;
    font-size: 14px;
    border-radius: ${({ theme }) => theme.radii.sm};
  `,
  sm: css`
    block-size: 38px;
    padding: 0 12px;
    font-size: 12px;
    border-radius: ${({ theme }) => theme.radii.xs};
  `,
};

export const Button = styled.button<{ $variant: Variant; $size: Size }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 0;
  font-weight: 700;
  transition: background 0.15s ease, color 0.15s ease, opacity 0.15s ease;
  ${({ $size }) => sizes[$size]}

  ${({ theme, $variant }) =>
    $variant === "primary" &&
    css`
      color: ${theme.colors.base.white};
      background: ${theme.colors.product.yellow};
      &:hover {
        background: ${theme.colors.product.yellowDark};
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `}
  ${({ theme, $variant }) =>
    $variant === "secondary" &&
    css`
      color: ${theme.colors.base.text};
      background: ${theme.colors.base.button};
      &:hover {
        background: ${theme.colors.base.hover};
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `}
  ${({ theme, $variant }) =>
    $variant === "icon" &&
    css`
      padding: 0;
      inline-size: 38px;
      block-size: 38px;
      justify-content: center;
      border-radius: ${theme.radii.md};
      color: ${theme.colors.base.white};
      background: ${theme.colors.product.purpleDark};
      &:hover {
        background: ${theme.colors.product.purple};
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    `}
`;

export function AppButton({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  children,
  ...rest
}: ButtonProps) {
  return (
    <Button $variant={variant} $size={size} {...rest}>
      {leftIcon}
      {children}
      {rightIcon}
    </Button>
  );
}
