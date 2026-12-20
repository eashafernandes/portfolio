import React from 'react';
import { motion } from 'motion/react';

export const WashiTape: React.FC<{
  variant?: 'yellow' | 'blue' | 'coral';
  className?: string;
}> = ({ variant = 'yellow', className = '' }) => {
  const variantClass =
    variant === 'blue'
      ? 'washi-tape-lilac'
      : variant === 'coral'
        ? 'washi-tape-coral'
        : 'washi-tape';

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-6 w-20 ${variantClass} ${className}`}
    />
  );
};

export const PushPin: React.FC<{
  color?: 'red' | 'blue' | 'ink' | 'amber';
  className?: string;
}> = ({ color = 'red', className = '' }) => {
  const colorMap = {
    red: 'bg-[#DC2626]',
    blue: 'bg-[#7E57C2]',
    ink: 'bg-[#1C1917]',
    amber: 'bg-[#D97706]',
  };

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-4 w-4 rounded-full border-2 border-ink ${colorMap[color]} shadow-[0_3px_0_rgba(28,25,23,0.45)] relative ${className}`}
    >
      <span className="absolute top-[2px] left-[2.5px] h-1.5 w-1.5 rounded-full bg-white/75" />
    </span>
  );
};

export const HandUnderline: React.FC<{
  color?: string;
  className?: string;
  delay?: number;
}> = ({ color = '#7E57C2', className = '', delay = 0.25 }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 240 16"
    fill="none"
    preserveAspectRatio="none"
    className={`pointer-events-none w-full h-3.5 ${className}`}
  >
    <motion.path
      d="M3 10.5C44 4.5 92 13 136 8.5C176 4.5 212 9 237 6.5"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    />
  </svg>
);

export const HighlighterMark: React.FC<{
  children: React.ReactNode;
  color?: string;
  delay?: number;
  className?: string;
}> = ({ children, color = '#EAE0FF', delay = 0.2, className = '' }) => (
  <span className={`relative inline-block ${className}`}>
    <motion.span
      aria-hidden="true"
      className="absolute -inset-x-1.5 bottom-0.5 top-[22%] -z-10 origin-left -rotate-1 rounded-[3px]"
      style={{ backgroundColor: color }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    />
    {children}
  </span>
);

export const HandArrow: React.FC<{
  color?: string;
  className?: string;
}> = ({ color = '#1C1917', className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 92 48"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M4 10C26 4 44 20 34 32C25 42 15 28 32 22C50 15 68 24 84 34"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.path
      d="M73 35.5L85.5 34.5L79.5 23.5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.3, delay: 1.35, ease: [0.16, 1, 0.3, 1] }}
    />
  </svg>
);

export const SpiralHoles: React.FC<{ count?: number; className?: string }> = ({
  count = 5,
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none flex flex-col justify-between gap-4 ${className}`}
  >
    {Array.from({ length: count }).map((_, idx) => (
      <span
        key={idx}
        className="block h-3.5 w-3.5 rounded-full border-2 border-ink/75 bg-paper shadow-inner"
      />
    ))}
  </div>
);

export const PaperMarquee: React.FC<{ items: string[] }> = ({ items }) => {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y-2 border-ink bg-sticky-sage py-2.5 -rotate-[0.6deg] my-6 select-none"
    >
      <div className="flex w-max items-center gap-8 animate-paper-marquee">
        {repeated.map((label, i) => (
          <span
            key={i}
            className="font-hand text-2xl font-bold text-ink tracking-wide flex items-center gap-8 whitespace-nowrap"
          >
            <span>{label}</span>
            <span className="text-lilac text-lg">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
