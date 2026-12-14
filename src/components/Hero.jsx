import { asset } from '../router.js';
import Button from './ui/Button.jsx';

/**
 * Hero — supplied background (animals on the left, open teal on the right) with the
 * supplied POLY logo as a separate element in that open space.
 * Desktop/tablet: one wide frame, logo + CTA on the right.
 * Mobile: logo on its own teal band above a dedicated crop of the animals (not a shrunken desktop).
 */
export default function Hero() {
  return (
    <section className="container hero" aria-label="POLY — Cut. Fold. Glue.">
      <div className="hero-frame">
        <picture className="hero-bg">
          <source media="(max-width: 600px)" srcSet={asset('poly_hero_background-mobile.webp')} />
          <source
            type="image/webp"
            srcSet={`${asset('poly_hero_background-1104.webp')} 1104w, ${asset('poly_hero_background.webp')} 1658w`}
            sizes="(max-width: 1168px) 100vw, 1104px"
          />
          <img
            src={asset('poly_hero_background.png')}
            alt="פסלי נייר Low-Poly של שור, פלמינגו וזיקית"
            width="1658"
            height="557"
            fetchpriority="high"
          />
        </picture>
        <div className="hero-brand">
          <picture>
            <source type="image/webp" srcSet={asset('poly_hero_logo.webp')} />
            <img
              className="hero-logo"
              src={asset('poly_hero_logo.png')}
              alt="POLY — Cut. Fold. Glue."
              width="605"
              height="270"
            />
          </picture>
          {/* documented variant: fixed 125px CTA over imagery */}
          <Button to="/products" size="sm" className="hero-cta" lang="en" dir="ltr">
            EXPLORE
          </Button>
        </div>
      </div>
    </section>
  );
}
