import { MinusIcon, PlusIcon } from '../Icons.jsx';

/** QuantitySelector — stepper used in the cart. Decreasing to 0 is allowed (removes the line). */
export default function QuantitySelector({ value, onChange, label, min = 0, max = 99 }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" aria-label="הוספת יחידה" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>
        <PlusIcon size="sm" />
      </button>
      <span className="qty-value" aria-live="polite">
        {value}
      </span>
      <button type="button" aria-label="הפחתת יחידה" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>
        <MinusIcon size="sm" />
      </button>
    </div>
  );
}
