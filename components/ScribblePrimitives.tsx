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

const SCRIBBLE_PATHS = [
  // Variant 0: slightly slanted chisel-tip stroke with rough nib edges
  'M 4 8 C 36 4, 92 10, 148 5 C 186 2, 214 7, 236 4 L 233 17 L 238 26 L 231 35 C 194 38, 142 32, 96 36 C 54 39, 18 33, 5 36 L 9 25 L 2 16 Z',
  // Variant 1: wavy hand-swiped highlight with uneven tail
  'M 2 9 C 44 12, 104 3, 164 8 C 198 11, 222 5, 237 7 L 232 18 L 239 28 L 230 37 C 188 34, 130 40, 74 35 C 38 32, 16 38, 4 34 L 8 22 L 1 15 Z',
  // Variant 2: quick double-pass scribble edge
  'M 5 6 C 48 3, 118 9, 178 4 C 206 2, 224 8, 235 6 L 239 14 L 233 23 L 237 33 C 204 37, 152 31, 100 37 C 52 40, 20 34, 3 36 L 6 24 L 1 14 Z',
];

export const ScribbleHighlight: React.FC<{
  children: React.ReactNode;
  color?: string;
  variant?: 0 | 1 | 2;
  delay?: number;
  className?: string;
}> = ({ children, color = '#EAE0FF', variant = 0, delay = 0.12, className = '' }) => (
  <span className={`relative inline-block isolate px-2 py-0.5 ${className}`}>
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 240 40"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-x-1 -inset-y-0.5 w-[calc(100%+8px)] h-[calc(100%+4px)] -z-10 origin-left"
      initial={{ scaleX: 0, opacity: 0.75 }}
      whileInView={{ scaleX: 1, opacity: 0.92 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <path d={SCRIBBLE_PATHS[variant]} fill={color} />
    </motion.svg>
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
