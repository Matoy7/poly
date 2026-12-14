import { asset, href } from '../router.js';

/**
 * Logo — the compact POLY mark (geometric fox + wordmark), supplied artwork.
 * Sized by height in CSS (.header-logo / .footer-logo); width follows the 1010:294 ratio,
 * object-fit: contain guarantees it is never distorted.
 */
export default function Logo({ className = '', linked = true }) {
  const img = (
    <picture>
      <source
        type="image/webp"
        srcSet={`${asset('poly_small_logo-320.webp')} 320w, ${asset('poly_small_logo-480.webp')} 480w`}
        sizes="180px"
      />
      <img src={asset('poly_small_logo.png')} alt="POLY" className={`logo ${className}`} width="1010" height="294" />
    </picture>
  );
  if (!linked) return img;
  return (
    <a href={href('/')} className="logo-link" aria-label="POLY — דף הבית">
      {img}
    </a>
  );
}
