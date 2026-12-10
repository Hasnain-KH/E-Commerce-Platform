import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/api';

function ProductCard({ product, index = 0 }) {
  return (
    <Link
      to={`/products/${product._id}`}
      className="product-card group block"
      style={{ '--card-index': index }}
    >
      <div className="product-card-image relative aspect-[0.81] overflow-hidden bg-[#ebe5db]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171510]/20 via-transparent to-white/10 opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
        {product.featured && (
          <span className="absolute left-4 top-4 border border-white/60 bg-[#f8f5ef]/90 px-3 py-2 text-[8px] uppercase tracking-[0.18em] text-[#584a36] backdrop-blur-sm">
            House favourite
          </span>
        )}
        <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#f8f5ef] text-[#453c30] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div className="pt-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#927957]">{product.category}</p>
          <span className="text-[9px] uppercase tracking-[0.15em] text-[#92897c]">Eau de parfum</span>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[25px] leading-tight text-[#29251f] transition-colors group-hover:text-[#806747]">
            {product.name}
          </h3>
          <p className="shrink-0 text-xs text-[#514638]">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#756d62]">
          {product.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-[#776348]">
          Discover scent
          <svg className="product-card-arrow h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

export default ProductCard;
