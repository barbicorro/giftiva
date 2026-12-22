/** El ícono de la app, dibujado para `ImageResponse`. */
export function GiftIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect width="100" height="100" fill="#c2134f" />
      <path
        d="M50 38C38 16 20 26 31 37c4 4 12 2 19 1 7 1 15 3 19-1 11-11-7-21-19 1z"
        fill="none"
        stroke="#ffc94d"
        strokeWidth="6"
      />
      <rect x="21" y="38" width="58" height="14" fill="#ffffff" />
      <rect x="26" y="55" width="48" height="26" fill="#ffffff" />
      <rect x="45" y="38" width="10" height="43" fill="#ffc94d" />
    </svg>
  );
}
