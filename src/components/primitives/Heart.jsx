
export default function Heart({
  size = 28,
  className = '',
  label
}) {
  return (
    <svg
      className={`heart ${className}`}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {/* Garis utama doodle */}
      <path
        d="M32 53
           C26 47 8 34 7 21
           C6 11 16 6 24 12
           C28 14 31 19 32 23
           C36 12 47 6 55 14
           C65 25 49 42 32 53Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Goresan kedua agar terlihat seperti coretan tangan */}
      <path
        d="M30 55
           C23 48 10 36 9 23
           C8 15 15 9 23 14
           C28 17 30 22 31 25
           C36 14 46 9 53 16
           C61 26 47 43 30 55Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />
    </svg>
  )
}
