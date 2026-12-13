import { asset, href } from '../router.js';

// The supplied hero artwork. Desktop/tablet: the same artwork with its teal
// background extended to the right (poly-hero-wide) so it spans the content
// width at a fixed height. Mobile: the original frame.
export default function Hero() {
  return (
    <section className="container hero" aria-label="POLY — Cut. Fold. Glue.">
      <div className="hero-frame">
        <picture>
          <source
            media="(min-width: 601px)"
            type="image/webp"
            srcSet={`${asset('poly-hero-wide-1300.webp')} 1300w, ${asset('poly-hero-wide.webp')} 2535w`}
            sizes="1140px"
          />
          <source media="(min-width: 601px)" srcSet={asset('poly-hero-wide.jpg')} />
          <source
            type="image/webp"
            srcSet={`${asset('poly-hero-900.webp')} 900w, ${asset('poly-hero.webp')} 1774w`}
            sizes="100vw"
          />
          <img
            src={asset('poly-hero.jpg')}
            alt="פסלי נייר Low-Poly של שור, פלמינגו וזיקית לצד הלוגו POLY והסלוגן Cut. Fold. Glue."
            width="1774"
            height="887"
            fetchpriority="high"
          />
        </picture>
        <a href={href('/products')} className="btn btn--primary hero-cta" lang="en" dir="ltr">
          SHOP
        </a>
      </div>
    </section>
  );
}
