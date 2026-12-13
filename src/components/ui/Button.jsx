import { href as toHash } from '../../router.js';

/**
 * Button — the only button/CTA component.
 * variant: 'primary' (orange CTA) | 'secondary' (outlined) | 'tertiary' (text link)
 * size:    'sm' (40) | 'md' (48, default) | 'lg' (56)
 * Pass `to` for an in-app route, `href` for an external URL, otherwise renders <button>.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  to,
  href,
  className = '',
  children,
  ...rest
}) {
  const cls = ['btn', `btn--${variant}`, `btn--${size}`, block && 'btn--block', className].filter(Boolean).join(' ');
  if (to) return <a href={toHash(to)} className={cls} {...rest}>{children}</a>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return (
    <button type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}

/**
 * IconButton — square/round icon control with a ≥44px hit area.
 * variant: 'ghost' (header, dialogs) | 'outline' (card add-to-cart)
 * size:    'sm' (40 visual, 44 hit area) | 'md' (44)
 * `label` is required: it becomes the accessible name.
 */
export function IconButton({ variant = 'ghost', size = 'md', label, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      className={`icon-btn icon-btn--${variant} icon-btn--${size} ${className}`.trim()}
      aria-label={label}
      title={label}
      {...rest}
    >
      {children}
    </button>
  );
}
