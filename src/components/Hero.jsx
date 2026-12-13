import { asset } from '../router.js';

// The supplied hero artwork, shown as-is (2:1) — never cropped.
export default function Hero() {
  return (
    <section className="container hero" aria-label="POLY — Cut. Fold. Glue.">
      <picture>
        <source
          type="image/webp"
          srcSet={`${asset('poly-hero-900.webp')} 900w, ${asset('poly-hero.webp')} 1774w`}
          sizes="(max-width: 1240px) 100vw, 1200px"
        />
        <img
          src={asset('poly-hero.jpg')}
          alt="פסלי נייר Low-Poly של שור, פלמינגו וזיקית לצד הלוגו POLY והסלוגן Cut. Fold. Glue."
          width="1774"
          height="887"
          fetchpriority="high"
        />
      </picture>
    </section>
  );
}
