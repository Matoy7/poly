import { useState } from 'react';
import Panel from './Panel.jsx';
import Button from './ui/Button.jsx';
import TextField from './ui/TextField.jsx';
import EmptyState from './ui/EmptyState.jsx';

export default function AccountDialog({ open, onClose }) {
  const [sent, setSent] = useState(false);
  const close = () => {
    setSent(false);
    onClose();
  };
  return (
    <Panel open={open} onClose={close} title="החשבון שלי" variant="dialog">
      {sent ? (
        <EmptyState title="בדקו את תיבת המייל" action={{ label: 'סגירה', onClick: close }}>
          שלחנו לכם קישור כניסה מאובטח לחשבון ולהורדות שלכם.
        </EmptyState>
      ) : (
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="text-secondary">נכנסים עם קישור למייל — בלי סיסמאות. כל הקבצים שרכשתם מחכים לכם בחשבון.</p>
          <TextField label="כתובת מייל" type="email" required dir="ltr" placeholder="name@example.com" autoComplete="email" />
          <Button type="submit" block>
            שליחת קישור כניסה
          </Button>
        </form>
      )}
    </Panel>
  );
}
