import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';
import { IconButton } from './ui/Button.jsx';
import { CartIcon, CloseIcon, MenuIcon, SearchIcon, UserIcon } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { href } from '../router.js';

export const NAV = [
  { path: '/', label: 'בית' },
  { path: '/products', label: 'מוצרים' },
  { path: '/how-it-works', label: 'איך זה עובד' },
  { path: '/contact', label: 'צרו קשר' },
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
        <IconButton
          className="menu-toggle"
          label={menu ? 'סגירת תפריט' : 'פתיחת תפריט'}
          aria-expanded={menu}
          aria-controls="main-nav"
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? <CloseIcon size="lg" /> : <MenuIcon size="lg" />}
        </IconButton>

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
          <IconButton className="hide-sm" label="החשבון שלי" onClick={onAccount}>
            <UserIcon size="lg" />
          </IconButton>
          <IconButton label="חיפוש" onClick={onSearch}>
            <SearchIcon size="lg" />
          </IconButton>
          <IconButton className="cart-btn" label={`עגלת קניות, ${count} פריטים`} onClick={() => setOpen(true)}>
            <CartIcon size="lg" />
            {/* key restarts the bump animation whenever the count changes */}
            <span className="cart-count" key={count} aria-hidden="true">
              {count}
            </span>
          </IconButton>
        </div>
      </div>
      {menu && <div className="nav-scrim" onClick={() => setMenu(false)} aria-hidden="true" />}
    </header>
  );
}
