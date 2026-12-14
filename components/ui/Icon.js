// Halki line icons (inline SVG, koi icon library nahi = kam JS)
const paths = {
  root: (
    <>
      <path d="M24 6v18" />
      <path d="M24 24c-6 4-8 10-8 18M24 24c6 4 8 10 8 18M24 28v14" />
      <path d="M24 12c-5-4-10-4-13-2 2 4 7 6 13 4M24 12c5-4 10-4 13-2-2 4-7 6-13 4" />
    </>
  ),
  drop: <path d="M24 6S11 21 11 30a13 13 0 0 0 26 0c0-9-13-24-13-24Zm-6 24a6 6 0 0 0 6 6" />,
  leaf: (
    <>
      <path d="M8 40C8 20 22 8 40 8c0 20-12 32-32 32Z" />
      <path d="M8 40 30 18" />
    </>
  ),
  spark: <path d="M24 6l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" />,
  shield: (
    <>
      <path d="M24 6 38 11v11c0 10-6 17-14 20-8-3-14-10-14-20V11Z" />
      <path d="m17 24 5 5 9-10" />
    </>
  ),
  wave: <path d="M6 18c6-6 12 6 18 0s12 6 18 0M6 30c6-6 12 6 18 0s12 6 18 0" />,
  truck: (
    <>
      <path d="M4 12h24v20H4zM28 20h9l7 7v5H28z" />
      <circle cx="12" cy="35" r="4" />
      <circle cx="36" cy="35" r="4" />
    </>
  ),
  cash: (
    <>
      <rect x="5" y="12" width="38" height="24" rx="4" />
      <circle cx="24" cy="24" r="5" />
      <path d="M11 18v12M37 18v12" />
    </>
  ),
  close: <path d="M14 14l20 20M34 14 14 34" />,
  arrow: <path d="M10 24h28M28 14l10 10-10 10" />,
};

export function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M16 3.2A12.8 12.8 0 0 0 5 22.5L3.3 28.7l6.4-1.7A12.8 12.8 0 1 0 16 3.2Z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11.6 9.6c.4-.4 1-.4 1.3.1l1.5 2.2c.3.4.2.9-.1 1.2l-.9.9a8.2 8.2 0 0 0 3.7 3.7l.9-.9c.3-.3.8-.4 1.2-.1l2.2 1.5c.5.3.5.9.1 1.3l-.9.9c-.8.8-2 1.1-3.1.7a12 12 0 0 1-7.1-7.1c-.4-1.1-.1-2.3.7-3.1Z" fill="currentColor" />
    </svg>
  );
}
