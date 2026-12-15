import { ArrowForwardIcon } from '../Icons.jsx';
import Button from './Button.jsx';

/**
 * SectionHeader — heading row for every content section.
 * Optional `action` = { to, label } renders the tertiary "see all" link.
 * Optional `controls` (e.g. carousel arrows) sit after the action at the row's end.
 */
export default function SectionHeader({ id, title, action, controls, as: Tag = 'h2' }) {
  return (
    <div className="section-header">
      <Tag id={id} className="section-title">
        {title}
      </Tag>
      {(action || controls) && (
        <div className="section-header-end">
          {action && (
            <Button variant="tertiary" to={action.to}>
              {action.label} <ArrowForwardIcon />
            </Button>
          )}
          {controls}
        </div>
      )}
    </div>
  );
}
