import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LUXURY_EASE, MOTION_DURATION } from '../lib/motion';

const wordmark = Array.from('alyan');

function Preloader() {
  const [isVisible, setIsVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setIsVisible(false), 1550);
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
