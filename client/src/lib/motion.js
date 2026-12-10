export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  reveal: 0.85,
  interaction: 0.24,
  preloader: 0.8,
};

export const revealVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: LUXURY_EASE },
  },
};

export const staggerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const mobileMenuVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
  exit: {
    opacity: 0,
    transition: { duration: MOTION_DURATION.interaction, ease: LUXURY_EASE },
  },
};

export const mobileMenuItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: MOTION_DURATION.interaction, ease: LUXURY_EASE },
  },
};

export const lenisEasing = (value) => 1 - Math.pow(1 - value, 4);
