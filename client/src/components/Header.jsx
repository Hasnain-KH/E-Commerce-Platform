import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { mobileMenuItemVariants, mobileMenuVariants } from '../lib/motion';

const ANNOUNCEMENT_HEIGHT = 32;
const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/#our-story', label: 'Our story', anchor: true },
  { to: '/products', label: 'Fragrances' },
];

function ArrowIcon() {
  return (
    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4.75 12h14.5m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isPastAnnouncement, setIsPastAnnouncement] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const previousScrollY = useRef(0);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);

  const isHomePage = pathname === '/';
  const isTransparent = isHomePage && !isPastAnnouncement && !isOpen;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsPastAnnouncement(currentScrollY >= ANNOUNCEMENT_HEIGHT);

      if (currentScrollY <= 4) {
        setIsHidden(false);
      } else if (currentScrollY > previousScrollY.current + 2) {
        setIsHidden(true);
      } else if (currentScrollY < previousScrollY.current - 2) {
        setIsHidden(false);
      }

      previousScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = (event) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    lenis?.stop();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const menu = mobileMenuRef.current;
    if (!menu) {
      return undefined;
    }

    const getFocusableItems = () => Array.from(
      menu.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );

    getFocusableItems()[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') {
        return;
      }

      const focusableItems = getFocusableItems();
      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];

      if (!firstItem || !lastItem) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  const isLinkActive = (link) => {
    if (link.anchor) {
      return pathname === '/' && hash === '#our-story';
    }

    if (link.end) {
      return pathname === link.to && !hash;
    }

    return pathname === link.to || pathname.startsWith(`${link.to}/`);
  };

  const renderLink = (link, mobile = false) => {
    const active = isLinkActive(link);
    const className = mobile
      ? 'mobile-menu-link'
      : `nav-link${active ? ' nav-link-active' : ''}${isTransparent ? ' nav-link--light' : ''}`;

    return (
      <Link
        key={link.to}
        to={link.to}
        className={`${className}${mobile && active ? ' mobile-menu-link-active' : ''}`}
        aria-current={active ? 'page' : undefined}
        onClick={mobile ? closeMenu : undefined}
      >
        {link.label}
      </Link>
    );
  };

  const menuVariants = prefersReducedMotion
    ? {
      hidden: { opacity: 1 },
      visible: { opacity: 1, transition: { duration: 0 } },
      exit: { opacity: 0, transition: { duration: 0 } },
    }
    : mobileMenuVariants;
  const menuItemVariants = prefersReducedMotion
    ? {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
      exit: { opacity: 1, y: 0, transition: { duration: 0 } },
    }
    : mobileMenuItemVariants;

  return (
    <header className="site-header">
      <div className="announcement-strip flex h-8 items-center justify-center bg-[#211F1B] px-4 text-center text-[8px] uppercase tracking-[0.2em] text-[#eee5d7] sm:text-[9px]">
        A little luxury for the everyday <span className="mx-2 text-[#C9A96E]">✳</span> Find your signature scent
      </div>

      <div
        aria-hidden="true"
        className={isHomePage ? 'site-nav-spacer site-nav-spacer-home' : 'site-nav-spacer'}
      />

      <div
        className={[
          'site-navigation',
          isTransparent ? 'site-navigation-transparent' : 'site-navigation-glass',
          isOpen ? 'site-navigation-menu-open' : '',
          isHidden && !isOpen ? 'site-navigation-hidden' : '',
        ].filter(Boolean).join(' ')}
        style={{ top: isPastAnnouncement ? 0 : 'var(--announcement-height)' }}
      >
        <div className="site-navigation-row container-shell flex h-[76px] items-center justify-between">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Alyan Parfums home"
            onClick={closeMenu}
          >
            <span className={`flex h-10 w-10 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-12 ${isTransparent ? 'border-white/45 text-white/85' : 'border-[#b39a77] text-[#8e7451]'}`}>
              <svg className="h-[21px] w-[21px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 3.2c.9 2.4 2.5 4 4.9 4.9-2.4.9-4 2.5-4.9 4.9-.9-2.4-2.5-4-4.9-4.9 2.4-.9 4-2.5 4.9-4.9Z" stroke="currentColor" strokeWidth="1.1" />
                <path d="M18.5 14.2c.5 1.4 1.4 2.3 2.8 2.8-1.4.5-2.3 1.4-2.8 2.8-.5-1.4-1.4-2.3-2.8-2.8 1.4-.5 2.3-1.4 2.8-2.8Z" stroke="currentColor" strokeWidth="1.1" />
                <path d="M5 14.7c.4 1 1 1.6 2 2-.9.4-1.6 1-2 2-.4-.9-1-1.6-2-2 .9-.4 1.6-1 2-2Z" stroke="currentColor" strokeWidth="1.1" />
              </svg>
            </span>
            <span>
              <span className={`block font-serif text-[25px] leading-none tracking-[0.02em] ${isTransparent ? 'text-[#f9f4ec]' : 'text-[#211F1B]'}`}>alyan</span>
              <span className={`mt-1 block text-[7px] uppercase tracking-[0.34em] ${isTransparent ? 'text-[#d9c3a3]' : 'text-[#8e7451]'}`}>Parfums</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-10 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => renderLink(link))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className={`hidden h-10 items-center gap-2 border px-4 text-[9px] uppercase tracking-[0.14em] transition-colors hover:border-[#9b805b] hover:text-[#8e7451] sm:inline-flex ${isTransparent ? 'border-white/45 text-white/85 hover:border-[#C9A96E] hover:text-[#f9f4ec]' : 'border-[#d6cbb9] text-[#514638]'}`}
            >
              Explore
              <ArrowIcon />
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center border transition-colors md:hidden ${isOpen || !isTransparent ? 'border-[#d6cbb9] text-[#453c30]' : 'border-white/45 text-white/85'}`}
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

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.nav
              ref={mobileMenuRef}
              id="mobile-nav"
              aria-label="Mobile navigation"
              className="mobile-menu md:hidden"
              variants={menuVariants}
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
              exit="exit"
            >
              <p className="mobile-menu-kicker">A fragrance house for the feeling</p>
              <div className="mobile-menu-links">
                {navLinks.map((link) => (
                  <motion.div key={link.to} variants={menuItemVariants}>
                    {renderLink(link, true)}
                  </motion.div>
                ))}
              </div>
              <motion.p className="mobile-menu-caption" variants={menuItemVariants}>
                Wear what feels like you.
              </motion.p>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Header;
