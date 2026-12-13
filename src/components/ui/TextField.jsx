import { useId } from 'react';

/**
 * TextField — the only text input.
 * Visible `label` by default; `hideLabel` keeps it for screen readers only.
 * `icon` renders a leading icon inside the field (search).
 */
export default function TextField({ label, hideLabel = false, icon, hint, error, className = '', ...inputProps }) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`field ${error ? 'has-error' : ''} ${className}`.trim()}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'field-label'}>
        {label}
      </label>
      <div className="field-control">
        {icon && <span className="field-icon" aria-hidden="true">{icon}</span>}
        <input id={id} className="field-input" aria-invalid={!!error} aria-describedby={describedBy} {...inputProps} />
      </div>
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
