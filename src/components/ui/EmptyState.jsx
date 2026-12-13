import Button from './Button.jsx';

/**
 * EmptyState — every "nothing here / done" message.
 * `action` = { label, to?, onClick? } renders a secondary button.
 * compact: inline variant inside lists (search results, filtered grids).
 */
export default function EmptyState({ title, children, action, compact = false }) {
  return (
    <div className={`empty-state ${compact ? 'empty-state--compact' : ''}`} role="status">
      {title && <p className="empty-state-title">{title}</p>}
      {children && <p className="empty-state-text">{children}</p>}
      {action && (
        <Button variant="secondary" to={action.to} onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
