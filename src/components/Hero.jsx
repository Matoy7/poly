import { asset } from '../router.js';
import Button from './ui/Button.jsx';

// The supplied hero artwork, shown as-is (2:1) — never cropped.
export default function Hero() {
  return (
    <section className="container hero" aria-label="POLY — Cut. Fold. Glue.">
      <div className="hero-frame">
      <picture>
        <source
          type="image/webp"
          srcSet={`${asset('poly-hero-900.webp')} 900w, ${asset('poly-hero.webp')} 1774w`}
          sizes="(max-width: 600px) 100vw, 881px"
        />
        <img
          src={asset('poly-hero.jpg')}
          alt="פסלי נייר Low-Poly של שור, פלמינגו וזיקית לצד הלוגו POLY והסלוגן Cut. Fold. Glue."
          width="1774"
          height="887"
          fetchpriority="high"
        />
      </picture>
        {/* documented variant: fixed 125px CTA over imagery */}
        <Button to="/products" size="sm" className="hero-cta" lang="en" dir="ltr">
          EXPLORE
        </Button>
      </div>
    </section>
  );
}
