const ADS_ENABLED = import.meta.env.VITE_ADS_ENABLED === 'true'

export default function AdSlot({ variant = 'in-content' }) {
  if (!ADS_ENABLED) return null

  return (
    <aside
      className={`ad-slot ad-slot-${variant}`}
      aria-label="Advertisement"
      data-ad-slot={variant}
    >
      <span>Advertisement</span>
    </aside>
  )
}
