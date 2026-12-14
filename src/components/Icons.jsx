// One consistent UI icon set: 24px grid, 1.75 stroke, currentColor (dark teal by default).
const Base = ({ children, size = 24, title, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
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

export const CartIcon = (p) => (
  <Base {...p}>
    <path d="M2.5 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.4-1.1L20.5 8H6" />
    <circle cx="9" cy="19.5" r="1.4" />
    <circle cx="17" cy="19.5" r="1.4" />
  </Base>
);

export const SearchIcon = (p) => (
  <Base {...p}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 21 21" />
  </Base>
);

export const UserIcon = (p) => (
  <Base {...p}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6" />
  </Base>
);

// Points toward the end of the reading direction in RTL (visually left).
export const ArrowIcon = (p) => (
  <Base {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Base>
);

export const ChevronIcon = (p) => (
  <Base {...p}>
    <path d="m14 6-6 6 6 6" />
  </Base>
);

export const MenuIcon = (p) => (
  <Base {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Base>
);

export const CloseIcon = (p) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Base>
);

export const PlusIcon = (p) => (
  <Base {...p}>
    <path d="M12 5v14M5 12h14" />
  </Base>
);

export const CheckIcon = (p) => (
  <Base {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Base>
);

export const MinusIcon = (p) => (
  <Base {...p}>
    <path d="M5 12h14" />
  </Base>
);

export const TrashIcon = (p) => (
  <Base {...p}>
    <path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" />
  </Base>
);

export const DownloadIcon = (p) => (
  <Base {...p}>
    <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />
  </Base>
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
