import Hero from '../components/Hero.jsx';
import Steps from '../components/Steps.jsx';
import FeaturedProducts from '../components/FeaturedProducts.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="intro container" aria-labelledby="intro-title">
        <h1 id="intro-title">פסלי נייר בתלת-ממד</h1>
        <p>מודלים להרכבה עצמית מנייר. מדפיסים, גוזרים, מקפלים ויוצרים.</p>
      </section>
      <FeaturedProducts />
      <Steps />
    </>
  );
}
