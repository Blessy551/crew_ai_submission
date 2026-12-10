import { forwardRef } from 'react'
import { ChevronsDown } from 'lucide-react'
import InventorySlot from './InventorySlot'
import { AGENT_COUNT } from '../../data/agents'

/**
 * Minecraft-style hotbar. Phase 1 renders ten empty slots with the first one
 * selected. Items are added in a later phase by mapping over `agents`.
 */
const Hotbar = forwardRef(function Hotbar({ selectedIndex = 0, slotCount = AGENT_COUNT }, ref) {
  return (
    <div ref={ref} className="pointer-events-none flex flex-col items-center gap-3">
      <p data-anim="hotbar-label" className="pixel-label text-parchment">
        Your inventory
      </p>

      <div
        data-anim="hotbar-frame"
        className="pixel-frame pointer-events-auto bg-obsidian/85 p-[calc(var(--px)*2)]"
      >
        <ol className="flex gap-[calc(var(--px)*2)]" aria-label="Agent inventory hotbar">
          {Array.from({ length: slotCount }, (_, i) => (
            <InventorySlot key={i} index={i} selected={i === selectedIndex} data-anim="hotbar-slot" />
          ))}
        </ol>
      </div>

      <p data-anim="hotbar-hint" className="pixel-label flex items-center gap-2 text-[8px] text-sand">
        Scroll to discover
        <ChevronsDown aria-hidden="true" size={12} strokeWidth={2.5} />
      </p>
    </div>
  )
})

export default Hotbar
