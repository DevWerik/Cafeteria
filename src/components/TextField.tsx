import styled, { css } from 'styled-components'

const baseField = css`
  block-size: 42px;
  padding: 0 12px;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid ${({ theme }) => theme.colors.base.input};
`

export const Field = styled.div`
  display: grid; gap: 6px;
  input { ${baseField}; }
  input:focus { outline: 2px solid ${({ theme }) => theme.colors.product.yellowDark}; }
`
