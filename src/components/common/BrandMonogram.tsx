interface BrandMonogramProps {
  size?: number
}

export function BrandMonogram({size = 34}: BrandMonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pkGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--accent-primary)" />
          <stop offset="65%" stopColor="var(--accent-secondary)" />
          <stop offset="100%" stopColor="var(--accent-highlight)" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="34"
        height="34"
        rx="9"
        fill="var(--bg-elevated)"
        stroke="url(#pkGrad)"
        strokeOpacity="0.65"
        strokeWidth="1.5"
      />
      <path
        d="M9.5 25V11H14.8C17 11 18.4 12.2 18.4 14.3C18.4 16.4 17 17.6 14.8 17.6H12V25H9.5ZM12 15.6H14.6C15.7 15.6 16.2 15.1 16.2 14.3C16.2 13.5 15.7 13 14.6 13H12V15.6Z"
        fill="var(--text-primary)"
      />
      <path
        d="M20.2 25V11H22.6V17.4L27.2 11H30L25.1 17.6L30.3 25H27.4L23.6 19.2L22.6 20.5V25H20.2Z"
        fill="url(#pkGrad)"
      />
    </svg>
  )
}
