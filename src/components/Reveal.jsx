import React from 'react';
import { motion } from 'framer-motion';

export const MAJESTIC_EASE = [0.22, 1, 0.36, 1];
export const MAJESTIC_ASSETS = '/themes/majestic';

export const Reveal = ({ children, className = '', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.9, delay, ease: MAJESTIC_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);
