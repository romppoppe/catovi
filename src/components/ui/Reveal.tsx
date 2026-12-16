import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Retardo en segundos, para escalonar elementos contiguos. */
  delay?: number;
  /** Desplazamiento vertical inicial en píxeles. */
  offset?: number;
}

/** Aparición arquitectónica al entrar en el viewport (una sola vez). */
export default function Reveal({ children, className, delay = 0, offset = 32 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
