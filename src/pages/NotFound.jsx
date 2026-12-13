import PageHeader from './PageHeader.jsx';
import { href } from '../router.js';

export default function NotFound() {
  return (
    <>
      <PageHeader title="העמוד לא נמצא" subtitle="נראה שהקיפול הזה לא הוביל לשום מקום." />
      <div className="container center">
        <a href={href('/')} className="btn btn--primary">
          חזרה לדף הבית
        </a>
      </div>
    </>
  );
}
