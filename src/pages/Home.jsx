import Hero from '../components/Hero.jsx';
import Steps from '../components/Steps.jsx';
import FeaturedProducts from '../components/FeaturedProducts.jsx';

export default function Home() {
  return (
    <>
      {/* Page heading kept for screen readers and SEO; not shown visually */}
      <h1 className="sr-only">POLY — פסלי נייר בתלת-ממד</h1>
      <Hero />
      <FeaturedProducts />
      <Steps />
    </>
  );
}
