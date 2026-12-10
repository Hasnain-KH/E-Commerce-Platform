import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { getProductById, formatPrice } from '../lib/api';

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');
        setNotFound(false);

        const data = await getProductById(id);
        if (!data) {
          setNotFound(true);
          return;
        }

        setProduct(data);
      } catch (err) {
        setError(err.message || 'Something went wrong while loading this product.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container-shell py-20">
        <LoadingSpinner message="Loading product details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-shell py-20">
        <div className="mx-auto max-w-2xl rounded-2xl border border-red-100 bg-red-50 px-6 py-6 text-sm text-red-700">
          <p>{error} Please make sure the server is running and try again.</p>
          <Link to="/products" className="mt-4 inline-flex font-medium text-brand underline underline-offset-4">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="container-shell py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="section-kicker">A scent out of reach</p>
          <h1 className="mt-4 font-serif text-4xl text-ink">Product not found</h1>
          <p className="mt-4 text-base leading-7 text-muted">
            The product you’re looking for may have been moved or is no longer available.
          </p>
          <Link to="/products" className="btn-primary mt-8">
            Browse all products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-[#e4ddd2] bg-[#f3eee6]">
        <div className="container-shell py-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <Link to="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true" className="text-[#b6aa98]">/</span>
            <Link to="/products" className="transition-colors hover:text-brand">
              Products
            </Link>
            <span aria-hidden="true" className="text-[#b6aa98]">/</span>
            <span className="text-[#514638]">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="relative overflow-hidden bg-[#ebe5db] shadow-soft">
            <div className="aspect-[0.86]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
            </div>
            <div className="absolute bottom-5 left-5 border border-white/50 bg-[#f8f5ef]/90 px-4 py-3 backdrop-blur-sm">
              <p className="text-[8px] uppercase tracking-[0.21em] text-[#927957]">Alyan · Parfums</p>
              <p className="mt-1 font-serif text-lg italic text-[#332c22]">A scent to return to</p>
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <p className="section-kicker">{product.category} · Eau de parfum</p>
            <h1 className="mt-4 font-serif text-5xl leading-[0.98] text-[#29251f] sm:text-7xl">
              {product.name}
            </h1>
            <p className="mt-6 font-serif text-3xl text-[#806747]">
              {formatPrice(product.price)}
            </p>

            <div className="mt-8 h-px w-full bg-[#ded6ca]" />

            <div className="mt-8">
              <p className="text-[9px] font-medium uppercase tracking-[0.21em] text-[#736858]">
                The composition
              </p>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#6d655a] sm:text-base sm:leading-8">
                {product.description}
              </p>
            </div>

            <div className="mt-9 grid grid-cols-3 border-y border-[#ded6ca] py-5">
              <div>
                <p className="text-[8px] uppercase tracking-[0.17em] text-[#927957]">Character</p>
                <p className="mt-2 font-serif text-lg text-[#40372c]">{product.category}</p>
              </div>
              <div className="border-x border-[#ded6ca] px-4">
                <p className="text-[8px] uppercase tracking-[0.17em] text-[#927957]">Concentration</p>
                <p className="mt-2 font-serif text-lg text-[#40372c]">Eau de parfum</p>
              </div>
              <div className="pl-4">
                <p className="text-[8px] uppercase tracking-[0.17em] text-[#927957]">Wear it</p>
                <p className="mt-2 font-serif text-lg text-[#40372c]">Your way</p>
              </div>
            </div>

            <div className="mt-7 flex items-start gap-4 bg-[#eee8de] p-5">
              <svg className="mt-0.5 h-5 w-5 shrink-0 text-[#9a7b53]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.5 14 9l5.5 2-5.5 2-2 5.5L10 13l-5.5-2L10 9l2-5.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#514638]">The wearing ritual</p>
                <p className="mt-2 text-xs leading-6 text-[#756d62]">
                  Mist gently onto pulse points and let the fragrance unfold with your own warmth.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-outline-dark">
                Continue exploring
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link to="/" className="text-[9px] uppercase tracking-[0.15em] text-[#71685d] transition-colors hover:text-[#806747]">
                Return home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductDetailPage;
