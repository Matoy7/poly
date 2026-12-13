import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import SearchDialog from './components/SearchDialog.jsx';
import AccountDialog from './components/AccountDialog.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductPage from './pages/ProductPage.jsx';
import NotFound from './pages/NotFound.jsx';
import { Blog, HowItWorks, Inspiration, Privacy, Support, Terms } from './pages/ContentPages.jsx';
import { useRoute } from './router.js';

const PAGES = {
  '/': Home,
  '/products': Products,
  '/how-it-works': HowItWorks,
  '/inspiration': Inspiration,
  '/blog': Blog,
  '/support': Support,
  '/terms': Terms,
  '/privacy': Privacy,
};

function renderPage(path, query) {
  const m = path.match(/^\/product\/([\w-]+)$/);
  if (m) return <ProductPage id={m[1]} key={m[1]} />;
  if (path === '/products') return <Products key={query} query={query} />;
  const Page = PAGES[path] || NotFound;
  return <Page />;
}

export default function App() {
  const { path, query } = useRoute();
  const [search, setSearch] = useState(false);
  const [account, setAccount] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => {
        e.preventDefault();
        document.getElementById('main')?.focus();
      }}>
        דילוג לתוכן
      </a>
      <Header route={path} onSearch={() => setSearch(true)} onAccount={() => setAccount(true)} />
      <main id="main" tabIndex={-1}>
        {renderPage(path, query)}
      </main>
      <Footer />
      <CartDrawer />
      <SearchDialog open={search} onClose={() => setSearch(false)} />
      <AccountDialog open={account} onClose={() => setAccount(false)} />
    </>
  );
}
