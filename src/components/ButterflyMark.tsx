interface ButterflyMarkProps {
  width?: number
  height?: number
  className?: string
}

export function ButterflyMark({
  width = 18,
  height = 19,
  className,
}: ButterflyMarkProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 64 68"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Symmetric slotted-bar SANROK butterfly mark (64x68) */}
      {/* Left wing vertical stripes */}
      <rect x="0" y="20" width="3" height="8" />
      <rect x="3" y="28" width="3" height="8" />
      <rect x="6" y="16" width="3" height="12" />
      <rect x="9" y="28" width="3" height="14" />
      <rect x="12" y="16" width="3" height="12" />
      <rect x="12" y="40" width="3" height="10" />
      <rect x="15" y="28" width="3" height="22" />
      <rect x="15" y="61" width="3" height="5" />
      <rect x="18" y="16" width="3" height="12" />
      <rect x="18" y="40" width="3" height="16" />
      <rect x="18" y="56" width="3" height="5" />
      <rect x="21" y="2" width="4" height="2" />
      <rect x="21" y="20" width="3" height="20" />
      <rect x="21" y="50" width="3" height="6" />
      <rect x="24" y="4" width="3" height="6" />
      <rect x="24" y="28" width="3" height="22" />
      <rect x="27" y="10" width="3" height="30" />

      {/* Center thorax */}
      <rect x="30" y="20" width="4" height="20" />

      {/* Right wing vertical stripes (mirrored) */}
      <rect x="34" y="10" width="3" height="30" />
      <rect x="37" y="4" width="3" height="6" />
      <rect x="37" y="28" width="3" height="22" />
      <rect x="39" y="2" width="4" height="2" />
      <rect x="40" y="20" width="3" height="20" />
      <rect x="40" y="50" width="3" height="6" />
      <rect x="43" y="16" width="3" height="12" />
      <rect x="43" y="40" width="3" height="16" />
      <rect x="43" y="56" width="3" height="5" />
      <rect x="46" y="28" width="3" height="22" />
      <rect x="46" y="61" width="3" height="5" />
      <rect x="49" y="16" width="3" height="12" />
      <rect x="49" y="40" width="3" height="10" />
      <rect x="52" y="28" width="3" height="14" />
      <rect x="55" y="16" width="3" height="12" />
      <rect x="58" y="28" width="3" height="8" />
      <rect x="61" y="20" width="3" height="8" />

      {/* Wing horizontal halftone bars */}
      <rect x="1" y="28" width="62" height="1.5" />
      <rect x="9" y="40" width="21" height="1.5" />
      <rect x="34" y="40" width="21" height="1.5" />
    </svg>
  )
}
