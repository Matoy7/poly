/** Chip — toggle used for filters. `count` shows how many results the option has. */
export default function Chip({ active = false, count, children, ...rest }) {
  return (
    <button type="button" className={`chip ${active ? 'is-active' : ''}`} aria-pressed={active} {...rest}>
      {children}
      {count !== undefined && <span className="chip-count">{count}</span>}
    </button>
  );
}
