export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="19" fill="#14402b" />
      <path d="M20 8C13 14 13 24 20 28C27 24 27 14 20 8Z" fill="#7fbf5f" />
      <path d="M20 11V30" stroke="#14402b" strokeWidth="1.4" />
      <path d="M19 30C11 29 8 23 8 20C14 20 18 24 19 30ZM21 30C29 29 32 23 32 20C26 20 22 24 21 30Z" fill="#e0a526" />
    </svg>
  );
}
