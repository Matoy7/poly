export default function PageHeader({ title, subtitle, eyebrow }) {
  return (
    <header className="page-header container">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {subtitle && <p className="page-sub">{subtitle}</p>}
    </header>
  );
}
