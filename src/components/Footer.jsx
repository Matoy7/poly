import Logo from './Logo.jsx';
import { NAV } from './Header.jsx';
import { href, asset } from '../router.js';
import { FacebookIcon, InstagramIcon, PinterestIcon, YoutubeIcon } from './Icons.jsx';

const SUPPORT = [
  { path: '/support', label: 'שאלות נפוצות' },
  { path: '/support#downloads', label: 'הורדות וקבצים' },
  { path: '/support#contact', label: 'צור קשר' },
  { path: '/how-it-works', label: 'מדריך הרכבה' },
];

// Brand social accounts are not set up yet — these point to the platforms.
const SOCIAL = [
  { url: 'https://www.instagram.com/', label: 'Instagram', Icon: InstagramIcon },
  { url: 'https://www.pinterest.com/', label: 'Pinterest', Icon: PinterestIcon },
  { url: 'https://www.facebook.com/', label: 'Facebook', Icon: FacebookIcon },
  { url: 'https://www.youtube.com/', label: 'YouTube', Icon: YoutubeIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <img className="footer-mountains" src={asset('poly-mountains-footer.png')} alt="" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo className="footer-logo" />
          <p className="tagline" lang="en" dir="ltr">
            Cut. Fold. Glue.
          </p>
          <p className="footer-about">פסלי נייר Low-Poly להורדה, הדפסה והרכבה בבית.</p>
        </div>

        <nav className="footer-col" aria-label="ניווט">
          <h2>ניווט</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.path}>
                <a href={href(n.path)}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="שירות לקוחות">
          <h2>שירות לקוחות</h2>
          <ul>
            {SUPPORT.map((n) => (
              <li key={n.path}>
                <a href={href(n.path)}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2>עקבו אחרינו</h2>
          <ul className="social">
            {SOCIAL.map(({ url, label, Icon }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <div className="footer-bottom-inner">
        <p>
          © {year} <span lang="en">POLY</span>. כל הזכויות שמורות.
        </p>
        <ul>
          <li>
            <a href={href('/terms')}>תנאי שימוש</a>
          </li>
          <li>
            <a href={href('/privacy')}>מדיניות פרטיות</a>
          </li>
        </ul>
        </div>
      </div>
    </footer>
  );
}
