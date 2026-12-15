// EXCEPTION to the Lucide-only rule: social-network brand marks.
// Lucide removed all brand logos in v1 (trademark policy), so these four footer marks
// stay as local outline SVGs drawn on Lucide's 24px grid with the same round caps/joins.
// Nothing else in the app may use this file.
const Base = ({ children, size = 24, title, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden={title ? undefined : true}
    role={title ? 'img' : undefined}
    {...rest}
  >
    {title && <title>{title}</title>}
    {children}
  </svg>
);

export const InstagramIcon = (p) => (
  <Base {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17 7h.01" />
  </Base>
);

export const PinterestIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M11 9.5c.5-1.3 1.6-2 3-1.8 1.7.3 2.5 1.9 2 3.6-.5 1.8-2 2.8-3.5 2.4M12.2 10.5 10 20" />
  </Base>
);

export const FacebookIcon = (p) => (
  <Base {...p}>
    <path d="M14.5 21v-8h2.7l.4-3.2h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7A21 21 0 0 0 15.4 3.6c-2.4 0-4 1.4-4 4.1v2.1H8.7V13h2.7v8" />
  </Base>
);

export const YoutubeIcon = (p) => (
  <Base {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10 9.5 5 2.5-5 2.5z" />
  </Base>
);
