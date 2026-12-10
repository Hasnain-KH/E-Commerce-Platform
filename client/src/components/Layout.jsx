import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useLenis } from 'lenis/react';
import Header from './Header';
import Footer from './Footer';
import Preloader from './Preloader';
import ScrollProgress from './ScrollProgress';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (!target) {
        return;
      }

      if (lenis) {
        lenis.scrollTo(target, { offset: -76 });
      } else {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      return;
    }

    if (lenis) {
      lenis.scrollTo(0);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, lenis]);

  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Preloader />
      <ScrollProgress />
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
