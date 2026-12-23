"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface Reveal3DProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal3D({
  children,
  delay = 0,
  className = "",
}: Reveal3DProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ClassicDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/70" />
      <span className="h-2 w-2 rotate-45 border border-gold bg-gold/30" />
      <span className="h-1.5 w-1.5 rotate-45 bg-burgundy" />
      <span className="h-2 w-2 rotate-45 border border-gold bg-gold/30" />
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/70" />
    </div>
  );
}
