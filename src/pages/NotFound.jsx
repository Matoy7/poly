import PageHeader from './PageHeader.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <>
      <PageHeader title="העמוד לא נמצא" subtitle="נראה שהקיפול הזה לא הוביל לשום מקום." />
      <div className="container center">
        <Button to="/">חזרה לדף הבית</Button>
      </div>
    </>
  );
}
