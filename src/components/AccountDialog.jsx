import { useState } from 'react';
import Panel from './Panel.jsx';

export default function AccountDialog({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const close = () => {
    setSent(false);
    onClose();
  };
  return (
    <Panel open={open} onClose={close} title="החשבון שלי" variant="dialog">
      {sent ? (
        <div className="empty-state">
          <p className="empty-title">בדקו את תיבת המייל</p>
          <p>שלחנו לכם קישור כניסה מאובטח לחשבון ולהורדות שלכם.</p>
          <button className="btn btn--outline" onClick={close}>
            סגירה
          </button>
        </div>
      ) : (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="muted">נכנסים עם קישור למייל — בלי סיסמאות. כל הקבצים שרכשתם מחכים לכם בחשבון.</p>
          <label className="field">
            <span>כתובת מייל</span>
            <input type="email" required dir="ltr" placeholder="name@example.com" autoComplete="email" />
          </label>
          <button type="submit" className="btn btn--primary btn--block">
            שליחת קישור כניסה
          </button>
        </form>
      )}
    </Panel>
  );
}
