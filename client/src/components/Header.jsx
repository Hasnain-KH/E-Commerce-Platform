import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/#our-story', label: 'Our story' },
  { to: '/products', label: 'Fragrances' },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="flex h-8 items-center justify-center bg-[#28241f] px-4 text-center text-[8px] uppercase tracking-[0.2em] text-[#eee5d7] sm:text-[9px]">
        A little luxury for the everyday <span className="mx-2 text-[#c5a77d]">✳</span> Find your signature scent
      </div>
      <div className="border-b border-[#e7e0d5] bg-[#f8f5ef]/95 backdrop-blur-md">
        <div className="container-shell flex h-[76px] items-center justify-between">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Alyan Parfums home"
            onClick={closeMenu}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b39a77] text-[#8e7451] transition-transform duration-500 group-hover:rotate-12">
              <svg className="h-[21px] w-[21px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.2c.9 2.4 2.5 4 4.9 4.9-2.4.9-4 2.5-4.9 4.9-.9-2.4-2.5-4-4.9-4.9 2.4-.9 4-2.5 4.9-4.9Z" stroke="currentColor" strokeWidth="1.1" />
                <path d="M18.5 14.2c.5 1.4 1.4 2.3 2.8 2.8-1.4.5-2.3 1.4-2.8 2.8-.5-1.4-1.4-2.3-2.8-2.8 1.4-.5 2.3-1.4 2.8-2.8Z" stroke="currentColor" strokeWidth="1.1" />
                <path d="M5 14.7c.4 1 1 1.6 2 2-.9.4-1.6 1-2 2-.4-.9-1-1.6-2-2 .9-.4 1.6-1 2-2Z" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </span>
            <span>
              <span className="block font-serif text-[25px] leading-none tracking-[0.02em] text-[#29251f]">alyan</span>
              <span className="mt-1 block text-[7px] uppercase tracking-[0.34em] text-[#8e7451]">Parfums</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              link.to.startsWith('/#') ? (
                <Link
                  key={link.to}
                  to={link.to}
                  className="nav-link"
                >
                  {link.label}
                </Link>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              )
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className="hidden h-10 items-center gap-2 border border-[#d6cbb9] px-4 text-[9px] uppercase tracking-[0.14em] text-[#514638] transition-colors hover:border-[#9b805b] hover:text-[#8e7451] sm:inline-flex"
            >
              Explore
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#d6cbb9] text-[#453c30] transition-colors hover:border-[#9b805b] hover:text-[#8e7451] md:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
              onClick={() => setIsOpen((previous) => !previous)}
            >
              {isOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {isOpen && (
          <nav id="mobile-nav" className="border-t border-[#e7e0d5] bg-[#f8f5ef] md:hidden" aria-label="Mobile navigation">
            <div className="container-shell flex flex-col py-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="border-b border-[#e7e0d5] py-4 text-[10px] uppercase tracking-[0.18em] text-[#514638] last:border-0"
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
