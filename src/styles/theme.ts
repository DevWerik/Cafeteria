export const theme = {
  colors: {
    product: {
      yellowDark: '#C47F17',
      yellow: '#DBAC2C',
      yellowLight: '#F1E9C9',
      purpleDark: '#4B2995',
      purple: '#8047F8',
      purpleLight: '#EBE5F9',
    },
    base: {
      title: '#272221',
      subtitle: '#403937',
      text: '#574F4D',
      label: '#8D8686',
      hover: '#D7D5D5',
      button: '#E6E5E5',
      input: '#EDEDED',
      card: '#F3F2F2',
      background: '#FAFAFA',
      white: '#FFFFFF',
    },
  },
  fonts: {
    heading: '"Baloo 2", cursive',
    body: 'Roboto, system-ui, -apple-system, Segoe UI, Helvetica, Arial, sans-serif',
  },
  radii: {
    xs: '4px',
    sm: '6px',
    md: '8px',
    lg: '12px',
    full: '999px',
  },
  shadow: {
    card: '0 2px 10px rgba(0,0,0,0.06)',
  },
  spacing: (n: number) => `${4 * n}px`,
} as const

export type AppTheme = typeof theme
