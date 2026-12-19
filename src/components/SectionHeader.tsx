import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  action,
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${
        isCenter ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? 'max-w-3xl' : 'max-w-2xl'}>
        <div
          className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
            isCenter ? 'justify-center' : ''
          } ${light ? 'text-[#D9BE83]' : 'text-[#9B7D42]'}`}
        >
          <span className="h-px w-8 bg-[#C5A15B]" aria-hidden="true" />
          <span>{eyebrow}</span>
          {isCenter && <span className="h-px w-8 bg-[#C5A15B]" aria-hidden="true" />}
        </div>
        <h2
          className={`font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            light ? 'text-[#F5F1E8]' : 'text-[#10291F]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              light ? 'text-[#F5F1E8]/80' : 'text-[#101813]/75'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
