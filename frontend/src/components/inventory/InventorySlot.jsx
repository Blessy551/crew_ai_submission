import { memo } from 'react'

/**
 * One Minecraft-style inventory slot. Empty in Phase 1; later it receives an
 * agent item (block illustration) as children.
 *
 * Props:
 *   index     0-based position, used for the accessible label
 *   selected  draws the brighter selection frame
 *   label     accessible name of the item, if any
 *   children  item artwork
 */
function InventorySlot({ index, selected = false, label, children, className = '', ...rest }) {
  return (
    <li
      className={`inventory-slot ${className}`}
      data-selected={selected ? 'true' : 'false'}
      data-slot={index + 1}
      aria-label={label ? `Slot ${index + 1}: ${label}` : `Slot ${index + 1}: empty`}
      aria-current={selected ? 'true' : undefined}
      {...rest}
    >
      {children && <div className="absolute inset-[15%] grid place-items-center">{children}</div>}
    </li>
  )
}

export default memo(InventorySlot)
