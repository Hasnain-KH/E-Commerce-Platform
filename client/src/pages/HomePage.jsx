import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getProducts } from '../lib/api';

const notes = [
  { title: 'The quiet ritual', copy: 'A few considered drops. A moment that is entirely yours.', number: '01' },
  { title: 'Made to linger', copy: 'Thoughtful compositions that unfold softly, hour after hour.', number: '02' },
  { title: 'Find your feeling', copy: 'Fresh, floral, or warm — follow the notes that feel like you.', number: '03' },
];

function ArrowIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading products.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const featuredProducts = products.filter((product) => product.featured);
  const featuredToShow = (featuredProducts.length > 0 ? featuredProducts : products).slice(0, 4);

  return (
    <div>
      <section className="hero-section relative overflow-hidden">
        <div className="hero-grain" aria-hidden="true" />
        <div className="container-shell relative grid min-h-[660px] items-center gap-12 py-14 sm:min-h-[730px] lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 lg:py-16">
          <div className="hero-copy relative z-10 max-w-xl py-6 lg:py-12">
            <p className="section-kicker text-[#c5a77d]">A fragrance house for the feeling</p>
            <h1 className="mt-7 font-serif text-[3.55rem] leading-[0.98] tracking-[-0.045em] text-[#f9f4ec] sm:text-7xl lg:text-[5.55rem]">
              Leave a little
              <span className="block italic text-[#d9c3a3]">wonder</span>
              wherever you go.
            </h1>
            <p className="mt-7 max-w-md text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              Quietly distinctive fragrances, composed to feel like the most beautiful part of being yourself.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link to="/products" className="btn-gold">
                Discover the collection <ArrowIcon />
              </Link>
              <a href="#our-story" className="link-light">
                Our point of view <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-14 flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-white/50">
              <span className="h-px w-12 bg-[#bda17c]/70" />
              Fragrance for the everyday ritual
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
            <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
            <div className="hero-image-frame relative ml-auto aspect-[0.84] w-[86%] overflow-hidden sm:w-[78%]">
              <img
                src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=1200&q=88"
                alt="An elegant perfume bottle in warm, soft light"
                className="hero-image h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171510]/45 via-transparent to-white/5" />
              <div className="absolute bottom-7 left-7 text-white">
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/75">Alyan · No. 04</p>
                <p className="mt-2 font-serif text-3xl italic">Santal d’Aube</p>
              </div>
            </div>
            <div className="hero-note-card absolute bottom-12 left-0 z-10 max-w-[205px] border border-white/15 bg-[#f7f2e9] p-5 shadow-2xl sm:bottom-16 sm:left-2">
              <p className="text-[9px] uppercase tracking-[0.24em] text-[#846b4d]">The first impression</p>
              <p className="mt-3 font-serif text-xl leading-tight text-[#29241f]">Soft woods.<br />Golden hour.</p>
              <span className="mt-4 block h-px w-9 bg-[#b49a74]" />
            </div>
            <p className="absolute right-0 top-8 hidden text-[9px] uppercase tracking-[0.28em] text-white/50 [writing-mode:vertical-rl] sm:block">
              Find your own kind of lovely
            </p>
          </div>
        </div>
        <div className="hero-bottom-line absolute bottom-0 left-0 right-0 h-px bg-white/10" />
      </section>

      <section className="bg-[#f3eee6]">
        <div className="container-shell grid gap-0 py-5 sm:grid-cols-3 sm:py-0">
          {[
            ['01', 'Composed with intention'],
            ['02', 'Made for everyday rituals'],
            ['03', 'A little luxury, always'],
          ].map(([number, label]) => (
            <div key={number} className="flex items-center gap-4 border-b border-[#ded6ca] py-4 last:border-b-0 sm:justify-center sm:border-b-0 sm:border-r sm:py-6 sm:last:border-r-0">
              <span className="font-serif text-sm italic text-[#9c8260]">{number}</span>
              <span className="text-[10px] uppercase tracking-[0.17em] text-[#5b5349]">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="collection" className="py-20 sm:py-28">
        <div className="container-shell">
          <div className="section-heading flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="section-kicker">The considered collection</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#29251f] sm:text-5xl">
                Scent, with a <span className="italic text-[#947b5c]">softer</span> point of view.
              </h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-3 border-b border-[#9d8462] pb-2 text-xs uppercase tracking-[0.16em] text-[#514638] transition-colors hover:text-[#987950]">
              Explore all fragrances <ArrowIcon />
            </Link>
          </div>

          <div className="mt-12 sm:mt-16">
            {loading && <LoadingSpinner message="Discovering the collection..." />}
            {!loading && error && (
              <div className="border border-red-200 bg-red-50 px-6 py-5 text-sm text-red-700">
                {error} Please make sure the server is running and try again.
              </div>
            )}
            {!loading && !error && featuredToShow.length === 0 && <EmptyState />}
            {!loading && !error && featuredToShow.length > 0 && (
              <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {featuredToShow.map((product, index) => (
                  <ProductCard key={product._id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="our-story" className="story-section overflow-hidden bg-[#eee8de]">
        <div className="container-shell grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
          <div className="story-image-wrap relative mx-auto w-full max-w-[560px]">
            <div className="story-image aspect-[1.05] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85"
                alt="Artisan perfume bottles, thoughtfully arranged"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-3 hidden border border-[#a58b68] bg-[#eee8de] px-5 py-4 sm:block">
              <p className="font-serif text-3xl italic text-[#756147]">Alyan</p>
              <p className="mt-1 text-[8px] uppercase tracking-[0.25em] text-[#71685b]">The art of wearing scent</p>
            </div>
          </div>
          <div className="max-w-xl lg:py-8">
            <p className="section-kicker">A note from us</p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.08] text-[#29251f] sm:text-5xl">
              The best things are felt, <span className="italic text-[#947b5c]">not announced.</span>
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#6d655a] sm:text-base sm:leading-8">
              We believe fragrance should meet you where you are. Close to the skin, quietly memorable, and entirely your own. Each Alyan scent is an invitation to slow down and notice.
            </p>
            <div className="mt-9 space-y-5">
              {notes.map((item) => (
                <div key={item.number} className="flex gap-5 border-t border-[#d7cdbf] pt-5">
                  <span className="font-serif text-sm italic text-[#a08764]">{item.number}</span>
                  <div>
                    <h3 className="font-serif text-xl text-[#332d26]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#71685d]">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/products" className="btn-outline-dark mt-9">
              Find your fragrance <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="closing-section relative overflow-hidden bg-[#26231e] px-5 py-20 text-center text-[#f7f2e9] sm:py-28">
        <div className="closing-glow" aria-hidden="true" />
        <div className="relative mx-auto max-w-2xl">
          <p className="section-kicker text-[#c5a77d]">Your next signature scent</p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-6xl">
            Make a moment <span className="italic text-[#d9c3a3]">of it.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
            Find the notes that stay with you long after the moment has passed.
          </p>
          <Link to="/products" className="btn-gold mt-8">
            Shop the fragrances <ArrowIcon />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
