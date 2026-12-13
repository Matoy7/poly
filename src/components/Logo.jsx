import { asset, href } from '../router.js';

export default function Logo({ className = '', linked = true }) {
  const img = (
    <img
      src={asset('poly-logo.svg')}
      alt="POLY"
      className={`logo ${className}`}
      width="346"
      height="100"
    />
  );
  if (!linked) return img;
  return (
    <a href={href('/')} className="logo-link" aria-label="POLY — דף הבית">
      {img}
    </a>
  );
}
