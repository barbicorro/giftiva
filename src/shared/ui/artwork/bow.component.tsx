type BowProps = {
  color: string;
  tail?: string;
  outline?: string;
  className?: string;
};

/** Un moño. `outline` dibuja el borde, para que se vea sobre una cinta igual. */
export function Bow({ color, tail = color, outline, className }: BowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={className}
      stroke={outline}
      strokeWidth={outline ? 2.8 : undefined}
      strokeLinejoin="round"
    >
      <path
        fill={tail}
        d="M30 32L16 58l9-3 3 8 8-29zM34 32l14 26-9-3-3 8-6-29z"
      />
      <path
        fill={color}
        d="M32 30C22 8 4 12 8 24c3 8 16 8 24 6zM32 30C42 8 60 12 56 24c-3 8-16 8-24 6z"
      />
      <rect x="25" y="22" width="14" height="15" rx="5" fill={color} />
    </svg>
  );
}
