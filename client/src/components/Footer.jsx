import { Link } from 'react-router-dom';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1f1d19] text-[#eee7dc]">
      <div className="container-shell grid gap-12 py-14 sm:py-16 md:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Alyan Parfums home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8b7658] text-[#c5a77d]">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.2c.9 2.4 2.5 4 4.9 4.9-2.4.9-4 2.5-4.9 4.9-.9-2.4-2.5-4-4.9-4.9 2.4-.9 4-2.5 4.9-4.9Z" stroke="currentColor" strokeWidth="1.1" />
                <path d="M18.5 14.2c.5 1.4 1.4 2.3 2.8 2.8-1.4.5-2.3 1.4-2.8 2.8-.5-1.4-1.4-2.3-2.8-2.8 1.4-.5 2.3-1.4 2.8-2.8Z" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </span>
            <span>
              <span className="block font-serif text-[25px] leading-none">alyan</span>
              <span className="mt-1 block text-[7px] uppercase tracking-[0.34em] text-[#c5a77d]">Parfums</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-xs leading-6 text-white/50">
            Fragrance for the moments that become memories. Find a scent that feels like you.
          </p>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.22em] text-[#c5a77d]">Explore</p>
          <ul className="mt-5 space-y-3 text-xs text-white/65">
            <li><Link to="/" className="transition-colors hover:text-white">Home</Link></li>
            <li><Link to="/products" className="transition-colors hover:text-white">The collection</Link></li>
            <li><Link to="/#our-story" className="transition-colors hover:text-white">Our story</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[9px] uppercase tracking-[0.22em] text-[#c5a77d]">A little note</p>
          <p className="mt-5 max-w-sm text-xs leading-6 text-white/50">
            Made for the everyday ritual. Thoughtfully composed, beautifully worn, and always personal.
          </p>
          <p className="mt-5 text-[9px] uppercase tracking-[0.16em] text-white/40">
            Find a scent that feels like you
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-[9px] uppercase tracking-[0.14em] text-white/40 sm:flex-row">
          <p>&copy; {year} Alyan Parfums</p>
          <p>Wear what feels like you.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
