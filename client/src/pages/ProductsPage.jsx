import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getProducts } from '../lib/api';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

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

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      <section className="bg-[#26231e] text-[#f8f3ea]">
        <div className="container-shell py-14 sm:py-20">
          <p className="section-kicker text-[#c5a77d]">Find the feeling</p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="font-serif text-5xl leading-none sm:text-7xl">
                The fragrance collection
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base sm:leading-8">
                Thoughtfully composed scents for the moments that stay with you. Take your time; find the one that feels like yours.
              </p>
            </div>
            {!loading && !error && products.length > 0 && (
              <p className="text-[9px] uppercase tracking-[0.18em] text-white/50">
                <span className="font-medium text-[#d9c3a3]">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'fragrance' : 'fragrances'}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-shell">
          {!loading && !error && products.length > 0 && (
            <div className="mb-10 flex flex-wrap gap-2 border-b border-[#e4ddd2] pb-7 sm:gap-3">
              {categories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-5 py-2.5 text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-[#332c22] text-[#f8f3ea]'
                        : 'border border-[#ddd4c6] bg-transparent text-[#706659] hover:border-[#9e825d] hover:text-[#806747]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {loading && <LoadingSpinner message="Loading products..." />}

          {!loading && error && (
            <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-5 text-sm text-red-700">
              {error} Please make sure the server is running and try again.
            </div>
          )}

          {!loading && !error && products.length === 0 && <EmptyState />}

          {!loading && !error && products.length > 0 && filteredProducts.length === 0 && (
            <EmptyState
              title="No products in this category"
              message="Try another category to see more products."
            />
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product._id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ProductsPage;
