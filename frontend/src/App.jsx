import CustomCursor from './components/cursor/CustomCursor'
import Hero from './sections/Hero'
import InventoryAnchor from './sections/InventoryAnchor'

export default function App() {
  return (
    <>
      <CustomCursor />
      <main>
        <Hero />
        <InventoryAnchor />
      </main>
    </>
  )
}
