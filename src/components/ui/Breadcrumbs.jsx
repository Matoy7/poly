import { Fragment } from 'react';
import { href } from '../../router.js';
import { ChevronForwardIcon } from '../Icons.jsx';

/**
 * Breadcrumbs — location trail for inner pages.
 * `items` = [{ label, to? }]; the last item (or any item without `to`) is the current page.
 * The chevron points toward the reading direction, so it flips correctly in RTL.
 */
export default function Breadcrumbs({ items }) {
  return (
    <nav className="container crumbs" aria-label="פירורי לחם">
      {items.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && <ChevronForwardIcon size="sm" />}
          {item.to && i < items.length - 1 ? (
            <a href={href(item.to)}>{item.label}</a>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
