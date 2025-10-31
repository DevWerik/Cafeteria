import styled from "styled-components";
import { Minus, Plus } from "../icons";

const Wrap = styled.div<{ $size: "md" | "sm" }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  block-size: ${({ $size }) => ($size === "md" ? "38px" : "32px")};
  background: ${({ theme }) => theme.colors.base.button};
  border-radius: ${({ theme }) => theme.radii.sm};
  button {
    border: 0;
    background: transparent;
    color: ${({ theme }) => theme.colors.product.purple};
    inline-size: 20px;
    block-size: 20px;
    display: grid;
    place-items: center;
  }
  button:hover {
    color: ${({ theme }) => theme.colors.product.purpleDark};
  }
  span {
    min-inline-size: 16px;
    text-align: center;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.base.text};
  }
`;

export interface QuantityInputProps {
  value: number;
  onChange: (next: number) => void;
  size?: "md" | "sm";
}

export function QuantityInput({
  value,
  onChange,
  size = "md",
}: QuantityInputProps) {
  return (
    <Wrap $size={size} aria-label="quantity-input">
      <button
        type="button"
        aria-label="decrement"
        onClick={() => onChange(Math.max(0, value - 1))}
      >
        <Minus size={14} />
      </button>
      <span>{value}</span>
      <button
        type="button"
        aria-label="increment"
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </Wrap>
  );
}
