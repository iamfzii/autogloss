'use client'

import { motion, Variants } from 'framer-motion'
import React from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';
type SlideDirection = 'left' | 'right';

const optimizedVariants: Variants = {
  hidden: ({ direction }: { direction: Direction }) => ({
    opacity: 0,
    transform: direction === 'up' ? 'translateY(20px)' : direction === 'down' ? 'translateY(-20px)' : direction === 'left' ? 'translateX(20px)' : 'translateX(-20px)',
  }),
  visible: ({ delay }: { delay: number }) => ({
    opacity: 1,
    transform: 'translateY(0) translateX(0)',
    transition: { 
      duration: 0.5,
      delay,
      ease: [0.16, 1, 0.3, 1] 
    },
  }),
};

interface OptimizedFadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
}

export const OptimizedFadeIn = ({ children, delay = 0, direction = 'up' }: OptimizedFadeInProps) => (
  <motion.div
    variants={optimizedVariants}
    initial="hidden"
    animate="visible"
    custom={{ direction, delay }}
    style={{ willChange: 'transform, opacity' }}
  >
    {children}
  </motion.div>
);

const scaleVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: { 
      duration: 0.4,
      delay,
      ease: [0.16, 1, 0.3, 1] 
    },
  }),
};

interface OptimizedScaleInProps {
  children: React.ReactNode;
  delay?: number;
}

export const OptimizedScaleIn = ({ children, delay = 0 }: OptimizedScaleInProps) => (
  <motion.div
    variants={scaleVariants}
    initial="hidden"
    animate="visible"
    custom={delay}
    style={{ willChange: 'transform, opacity' }}
  >
    {children}
  </motion.div>
);

const slideVariants: Variants = {
  hidden: ({ direction }: { direction: SlideDirection }) => ({
    opacity: 0,
    transform: direction === 'left' ? 'translateX(-50px)' : 'translateX(50px)',
  }),
  visible: ({ delay }: { delay: number }) => ({
    opacity: 1,
    transform: 'translateX(0)',
    transition: { 
      duration: 0.6,
      delay,
      ease: [0.16, 1, 0.3, 1] 
    },
  }),
};

interface OptimizedSlideInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: SlideDirection;
}

export const OptimizedSlideIn = ({ children, delay = 0, direction = 'left' }: OptimizedSlideInProps) => (
  <motion.div
    variants={slideVariants}
    initial="hidden"
    animate="visible"
    custom={{ direction, delay }}
    style={{ willChange: 'transform, opacity' }}
  >
    {children}
  </motion.div>
);
