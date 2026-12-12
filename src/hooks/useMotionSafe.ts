import { useReducedMotion } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function useMotionSafe() {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion: Boolean(prefersReducedMotion),
    fadeUp: {
      hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: prefersReducedMotion ? 0 : 0.75,
          ease: EDITORIAL_EASE,
        },
      },
    },
    fadeIn: {
      hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration: prefersReducedMotion ? 0 : 0.8,
          ease: EDITORIAL_EASE,
        },
      },
    },
  };
}
