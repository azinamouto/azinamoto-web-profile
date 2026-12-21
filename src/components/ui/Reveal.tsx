import { motion, useReducedMotion } from 'motion/react';
import type { PropsWithChildren } from 'react';

export function Reveal({ children, className, delay = 0 }: PropsWithChildren<{ className?: string; delay?: number }>) {
  const reduced = useReducedMotion();
  return <motion.div className={className}
    initial={reduced ? false : { opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px 40px' }}
    transition={{ duration: .65, delay, ease: [.2, .75, .22, 1] }}>
    {children}
  </motion.div>;
}
