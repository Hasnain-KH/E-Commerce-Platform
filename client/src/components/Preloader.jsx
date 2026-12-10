import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE, MOTION_DURATION } from '../lib/motion';

const wordmark = Array.from('alyan');
const STORAGE_KEY = 'alyan-preloader-played';

function shouldPlayPreloader() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== 'true';
  } catch (error) {
    if (error instanceof DOMException) {
      return false;
    }

    throw error;
  }
}

function Preloader() {
  const [isVisible, setIsVisible] = useState(shouldPlayPreloader);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    try {
      window.sessionStorage.setItem(STORAGE_KEY, 'true');
    } catch (error) {
      if (error instanceof DOMException) {
        console.warn('Session storage is unavailable; skipping the preloader.', error);
        setIsVisible(false);
        return undefined;
      }

      throw error;
    }

    const timeoutId = window.setTimeout(() => setIsVisible(false), 950);
    return () => window.clearTimeout(timeoutId);
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="alyan-preloader"
          aria-hidden="true"
          className="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: MOTION_DURATION.preloader, ease: LUXURY_EASE }}
        >
          <div className="preloader-content">
            <div className="preloader-wordmark">
              {wordmark.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.09,
                    ease: LUXURY_EASE,
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>
            <motion.span
              className="preloader-rule"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.45, ease: LUXURY_EASE }}
            />
            <p className="preloader-caption">Parfums</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Preloader;
