/** Un atomo stilizzato: nucleo e due orbite. */
export default function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className="me-2" aria-hidden="true">
      <g fill="none" stroke="var(--tblr-primary)" strokeWidth="2"><ellipse cx="16" cy="16" rx="14" ry="5.5" transform="rotate(45 16 16)" /><ellipse cx="16" cy="16" rx="14" ry="5.5" transform="rotate(-45 16 16)" /></g>
      <circle cx="16" cy="16" r="3" fill="var(--tblr-primary)" />
    </svg>
  )
}
