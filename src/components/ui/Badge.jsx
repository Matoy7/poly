/**
 * Badge — status label on product media.
 * tone: 'accent' (orange, e.g. מומלץ) | 'secondary' (mint, e.g. חדש) | 'sale' (discount)
 */
export default function Badge({ tone = 'secondary', children }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}
