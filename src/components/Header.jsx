import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { CartIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { href } from '../router.js';

export const NAV = [
  { path: '/', label: 'בית' },
  { path: '/products', label: 'מוצרים' },
  { path: '/how-it-works', label: 'איך זה עובד' },
  { path: '/inspiration', label: 'השראה' },
  { path: '/blog', label: 'בלוג' },
];

const isActive = (current, path) =>
  path === '/' ? current === '/' : current === path || current.startsWith(`${path}/`) ||
  (path === '/products' && current.startsWith('/product/'));

export default function Header({ route, onSearch, onAccount }) {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [route]);
  useEffect(() => {
    document.body.classList.toggle('no-scroll', menu);
  }, [menu]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          className="icon-btn menu-toggle"
          aria-label={menu ? 'סגירת תפריט' : 'פתיחת תפריט'}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Logo className="header-logo" />

        <nav id="main-nav" className={`main-nav ${menu ? 'is-open' : ''}`} aria-label="ניווט ראשי">
          <ul>
            {NAV.map((item) => {
              const active = isActive(route, item.path);
              return (
                <li key={item.path}>
                  <a
                    href={href(item.path)}
                    className={active ? 'is-active' : undefined}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <button className="icon-btn hide-sm" aria-label="החשבון שלי" onClick={onAccount}>
            <UserIcon />
          </button>
          <button className="icon-btn" aria-label="חיפוש" onClick={onSearch}>
            <SearchIcon />
          </button>
          <button
            className="icon-btn cart-btn"
            aria-label={`עגלת קניות, ${count} פריטים`}
            onClick={() => setOpen(true)}
          >
            <CartIcon />
            <span className="cart-count" aria-hidden="true">
              {count}
            </span>
          </button>
        </div>
      </div>
      {menu && <div className="nav-scrim" onClick={() => setMenu(false)} aria-hidden="true" />}
    </header>
  );
}
