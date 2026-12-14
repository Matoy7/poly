import { asset } from '../router.js';
import Button from './ui/Button.jsx';

/**
 * Hero — supplied background (animals on the left, open teal on the right) with the
 * supplied POLY logo as a separate element in that open space.
 * Desktop/tablet: one wide frame, logo + CTA on the right.
 * Mobile (≤600): the previous hero artwork (poly-hero, logo baked in) with EXPLORE below it.
 */
export default function Hero() {
  return (
    <section className="container hero" aria-label="POLY — Cut. Fold. Glue.">
      <div className="hero-frame">
        <picture className="hero-bg">
          {/* mobile keeps the previous hero artwork (logo baked in) */}
          <source
            media="(max-width: 600px)"
            type="image/webp"
            srcSet={`${asset('poly-hero-900.webp')} 900w, ${asset('poly-hero.webp')} 1774w`}
            sizes="100vw"
          />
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
            {/* hidden on mobile — 1px placeholder so the logo isn't downloaded there */}
            <source media="(max-width: 600px)" srcSet="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" />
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
