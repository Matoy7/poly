import { ArrowIcon } from '../Icons.jsx';
import Button from './Button.jsx';

/**
 * SectionHeader — heading row for every content section.
 * Optional `action` = { to, label } renders the tertiary "see all" link.
 */
export default function SectionHeader({ id, title, action, as: Tag = 'h2' }) {
  return (
    <div className="section-header">
      <Tag id={id} className="section-title">
        {title}
      </Tag>
      {action && (
        <Button variant="tertiary" to={action.to}>
          {action.label} <ArrowIcon size={18} />
        </Button>
      )}
    </div>
  );
}
