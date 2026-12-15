import { useCallback, useEffect, useRef, useState } from 'react';
import ProductCard from './ProductCard.jsx';
import SectionHeader from './ui/SectionHeader.jsx';
import Button, { IconButton } from './ui/Button.jsx';
import { ChevronIcon } from './Icons.jsx';
import { products } from '../data/products.js';

const MOBILE_STEP = 2; // mobile: one row at a time, "עוד" reveals the next row

/**
 * FeaturedProducts — "מודלים נבחרים".
 * Desktop/tablet: a one-row track with prev/next arrows overlapping the track's sides on the
 * image centre line (one card per step); an arrow hides when there's nothing further that way.
 * Mobile (≤600): 2-column grid showing one row; "עוד" reveals more, then disappears.
 */
export default function FeaturedProducts() {
  const track = useRef(null);
  const [shown, setShown] = useState(MOBILE_STEP);
  const [edges, setEdges] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const pos = Math.abs(el.scrollLeft); // RTL scrollLeft runs 0 → negative
    setEdges({ start: pos <= 1, end: pos >= max - 1 });
    // arrows sit on the vertical centre of the card images
    const img = el.querySelector('.product-media');
    if (img) {
      const r = img.getBoundingClientRect();
      const top = el.parentElement.getBoundingClientRect().top;
      el.parentElement.style.setProperty('--arrow-y', `${r.top - top + r.height / 2}px`);
    }
  }, []);

  useEffect(() => {
    const el = track.current;
    measure();
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const step = (dir) => {
    const el = track.current;
    const card = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const rtl = getComputedStyle(el).direction === 'rtl';
    // dir 1 = next (toward the inline end: left in RTL)
    el.scrollBy({
      left: (rtl ? -1 : 1) * dir * (card.offsetWidth + gap),
      behavior: 'smooth',
    });
  };

  const showMore = () => {
    const next = Math.min(shown + MOBILE_STEP, products.length);
    setShown(next);
    // move focus to the first newly revealed product
    requestAnimationFrame(() => track.current?.children[shown]?.querySelector('a')?.focus());
  };

  const scrollable = !(edges.start && edges.end);

  return (
    <section className="section container featured" aria-labelledby="featured-title">
      <SectionHeader id="featured-title" title="מודלים נבחרים" action={{ to: '/products', label: 'לכל המוצרים' }} />
      <div className="carousel">
        {scrollable && (
          <div className="carousel-arrows" role="group" aria-label="דפדוף במודלים">
            <IconButton
              variant="outline"
              size="sm"
              label="הקודם"
              className="carousel-prev"
              onClick={() => step(-1)}
              disabled={edges.start}
            >
              <ChevronIcon size={20} style={{ transform: 'scaleX(-1)' }} />
            </IconButton>
            <IconButton
              variant="outline"
              size="sm"
              label="הבא"
              className="carousel-next"
              onClick={() => step(1)}
              disabled={edges.end}
            >
              <ChevronIcon size={20} />
            </IconButton>
          </div>
        )}
        <div className="product-track" ref={track}>
          {products.map((p, i) => (
            <div key={p.id} className={`product-track-item ${i >= shown ? 'is-more' : ''}`.trim()}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
      {shown < products.length && (
        <div className="show-more">
          <Button variant="secondary" size="sm" onClick={showMore}>
            עוד <ChevronIcon size={18} style={{ transform: 'rotate(-90deg)' }} />
          </Button>
        </div>
      )}
    </section>
  );
}
