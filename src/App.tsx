// src/App.tsx
import { ThemeProvider } from 'styled-components'
import { theme } from './styles/theme'
import { GlobalStyle } from './styles/GlobalStyle'
import { IconButtonWithBadge } from './components/IconButtonWithBadge'
import { ShoppingCart } from './icons'
import { CoffeeCard } from './components/CoffeeCard'
import { useState } from 'react'

export default function App() {
  const [qty, setQty] = useState(1)
  const [cart, setCart] = useState(0)
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <header style={{ display: 'flex', justifyContent: 'flex-end', padding: 16 }}>
        <IconButtonWithBadge count={cart} onClick={() => {}}>
          <ShoppingCart weight="fill" />
        </IconButtonWithBadge>
      </header>

      <main style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 24 }}>
        <CoffeeCard
          imageSrc="/coffees/expresso-tradicional.png"
          name="Expresso Tradicional"
          description="O tradicional café feito com água quente e grãos moídos"
          tags={['Tradicional']}
          price={9.9}
          qty={qty}
          onQtyChange={setQty}
          onAdd={() => setCart(c => c + qty)}
        />
      </main>
    </ThemeProvider>
  )
}
