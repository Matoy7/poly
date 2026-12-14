import { fn } from 'storybook/test';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import Home from './Home.jsx';
import Products from './Products.jsx';
import ProductPage from './ProductPage.jsx';
import NotFound from './NotFound.jsx';
import { Contact, HowItWorks, Support } from './ContentPages.jsx';

// Full-page compositions: the same Header + page + Footer shell as App.jsx.
const Shell = ({ route, children }) => (
  <>
    <Header route={route} onSearch={fn()} onAccount={fn()} />
    <main>{children}</main>
    <Footer />
  </>
);

export default {
  title: 'Pages',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'עמודים מלאים — לבדיקת שילוב הרכיבים, ריווח הסקשנים ותגובתיות. כל עמוד ב-iframe משלו.' }, story: { inline: false, height: '900px' } },
    a11y: { config: { rules: [] } }, // full page: all rules, including landmarks and headings
  },
};

export const HomePage = { name: 'Home', render: () => <Shell route="/"><Home /></Shell> };
export const HomeMobile = { name: 'Home · mobile', globals: { viewport: { value: 'mobile' } }, render: () => <Shell route="/"><Home /></Shell> };
export const ProductsPage = { name: 'Products (filters)', render: () => <Shell route="/products"><Products /></Shell> };
export const ProductsEmpty = { name: 'Products · empty filter', render: () => <Shell route="/products"><Products query="level=1" /></Shell> };
export const Product = { name: 'Product detail', render: () => <Shell route="/product/bull"><ProductPage id="bull" /></Shell> };
export const ProductMobile = { name: 'Product detail · mobile', globals: { viewport: { value: 'mobile' } }, render: () => <Shell route="/product/fox"><ProductPage id="fox" /></Shell> };
export const How = { name: 'How it works', render: () => <Shell route="/how-it-works"><HowItWorks /></Shell> };
export const ContactPage = { name: 'Contact', render: () => <Shell route="/contact"><Contact /></Shell> };
export const SupportPage = { name: 'Support (FAQ)', render: () => <Shell route="/support"><Support /></Shell> };
export const NotFoundPage = { name: 'NotFound (404)', render: () => <Shell route="/nope"><NotFound /></Shell> };
