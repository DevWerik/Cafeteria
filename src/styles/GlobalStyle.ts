import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root { color-scheme: light; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body, #root { block-size: 100%; }
  body {
    background: ${({ theme }) => theme.colors.base.background};
    color: ${({ theme }) => theme.colors.base.text};
    -webkit-font-smoothing: antialiased;
  }
  h1,h2,h3,h4,h5,h6 { font-family: ${({ theme }) =>
    theme.fonts.heading}; color: ${({ theme }) =>
  theme.colors.base.title}; line-height: 1.3; }
  p, span, input, button, label { font-family: ${({ theme }) =>
    theme.fonts.body}; line-height: 1.3; }
  button { cursor: pointer; }
`;
