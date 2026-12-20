import React from 'react';
import { motion } from 'motion/react';

const drawTransition = (delay = 0, duration = 0.75) => ({
  pathLength: { duration, delay, ease: [0.16, 1, 0.3, 1] as const },
  opacity: { duration: 0.25, delay },
});

export const DoodleCoffee: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0.2,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 88 92"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    {/* Steam curls */}
    <motion.path
      d="M28 24C24 18 32 14 28 7"
      stroke="#7E57C2"
      strokeWidth="2.4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.35, 0.6)}
    />
    <motion.path
      d="M42 22C38 15 47 11 42 5"
      stroke="#7E57C2"
      strokeWidth="2.4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.48, 0.6)}
    />
    {/* Cup fill accent */}
    <motion.path
      d="M17 34C17 34 16 64 22 72C26 77 48 77 53 72C59 64 58 34 58 34H17Z"
      fill="#EAE0FF"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, delay: delay + 0.2 }}
    />
    {/* Cup outline */}
    <motion.path
      d="M17 34C17 34 16 64 22 72C26 77 48 77 53 72C59 64 58 34 58 34C58 31 17 31 17 34Z"
      stroke="#1C1917"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay, 0.8)}
    />
    {/* Handle */}
    <motion.path
      d="M58 41C68 39 71 49 67 56C64 61 56 60 55 59"
      stroke="#1C1917"
      strokeWidth="2.6"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.25, 0.5)}
    />
    {/* Saucer */}
    <motion.path
      d="M10 78C24 85 52 85 66 78"
      stroke="#1C1917"
      strokeWidth="2.6"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.3, 0.5)}
    />
    {/* Tiny heart on mug */}
    <motion.path
      d="M37 58C31 53 31 47 35 47C36.5 47 37 49 37 49C37 49 37.8 47 39.5 47C43 47 43 53 37 58Z"
      fill="#7E57C2"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35, delay: delay + 0.5 }}
    />
  </svg>
);

export const DoodleSparkles: React.FC<{
  className?: string;
  color?: string;
  secondaryColor?: string;
}> = ({ className = '', color = '#7E57C2', secondaryColor = '#1C1917' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 56"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M24 6C24.5 16 26.5 21 36 22C26.5 23 24.5 28 24 38C23.5 28 21.5 23 12 22C21.5 21 23.5 16 24 6Z"
      fill="#FEF3A8"
      stroke={secondaryColor}
      strokeWidth="2.2"
      strokeLinejoin="round"
      initial={{ scale: 0, opacity: 0, rotate: -15 }}
      whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
    />
    <motion.path
      d="M48 26C48.3 32 49.5 34.5 55 35C49.5 35.5 48.3 38 48 44C47.7 38 46.5 35.5 41 35C46.5 34.5 47.7 32 48 26Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.3 }}
    />
    <motion.circle
      cx="11"
      cy="44"
      r="2.8"
      fill={color}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: 0.4 }}
    />
    <motion.circle
      cx="46"
      cy="10"
      r="2.2"
      fill={secondaryColor}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: 0.45 }}
    />
  </svg>
);

export const DoodlePaperPlane: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0.2,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 132 76"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    {/* Dashed flight loop */}
    <motion.path
      d="M6 62C22 70 46 66 44 48C42 32 22 36 28 50C35 64 68 58 84 40"
      stroke="#7E57C2"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="5 6"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={drawTransition(delay, 0.9)}
    />
    {/* Plane body */}
    <motion.path
      d="M78 24L126 10L106 50L94 34L78 24Z"
      fill="#EAE0FF"
      stroke="#1C1917"
      strokeWidth="2.4"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={drawTransition(delay + 0.35, 0.6)}
    />
    <motion.path
      d="M126 10L94 34L95 45L102 39"
      stroke="#1C1917"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={drawTransition(delay + 0.5, 0.45)}
    />
  </svg>
);

export const DoodleLightbulb: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0.2,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 72 86"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    {/* Light rays */}
    <motion.path
      d="M36 4V11M14 14L19 19M58 14L53 19M6 34H13M59 34H66"
      stroke="#7E57C2"
      strokeWidth="2.4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.45, 0.5)}
    />
    {/* Bulb glass */}
    <motion.path
      d="M27 56C27 50 18 45 18 33C18 22 26 16 36 16C46 16 54 22 54 33C54 45 45 50 45 56"
      fill="#FEF3A8"
      stroke="#1C1917"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay, 0.7)}
    />
    {/* Filament */}
    <motion.path
      d="M31 44C31 38 35 37 36 41C37 37 41 38 41 44M32 56V46M40 56V46"
      stroke="#1C1917"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.25, 0.45)}
    />
    {/* Screw base */}
    <motion.path
      d="M26 60H46M28 66H44M31 72H41"
      stroke="#1C1917"
      strokeWidth="2.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay + 0.35, 0.4)}
    />
  </svg>
);

export const DoodleDice: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0.25,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 68 68"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.rect
      x="11"
      y="11"
      width="46"
      height="46"
      rx="10"
      fill="#D8F3DC"
      stroke="#1C1917"
      strokeWidth="2.6"
      transform="rotate(-9 34 34)"
      initial={{ scale: 0.7, opacity: 0, rotate: -22 }}
      whileInView={{ scale: 1, opacity: 1, rotate: -9 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 18, delay }}
    />
    <motion.g
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: delay + 0.25, duration: 0.3 }}
      fill="#1C1917"
    >
      <circle cx="24" cy="24" r="3.4" />
      <circle cx="43" cy="21" r="3.4" />
      <circle cx="34" cy="34" r="3.4" fill="#7E57C2" />
      <circle cx="26" cy="45" r="3.4" />
      <circle cx="45" cy="42" r="3.4" />
    </motion.g>
  </svg>
);

export const DoodleCloud: React.FC<{ className?: string; delay?: number }> = ({
  className = '',
  delay = 0.2,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 92 54"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M22 44H68C77 44 82 37 80 30C78 23 71 21 66 22C63 11 51 8 42 15C34 11 24 16 23 25C15 24 9 30 11 37C12 42 17 44 22 44Z"
      fill="#FFFDF7"
      stroke="#1C1917"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(delay, 0.8)}
    />
    {/* Tiny happy blush + eyes */}
    <motion.g
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: delay + 0.45 }}
    >
      <circle cx="38" cy="31" r="1.8" fill="#1C1917" />
      <circle cx="52" cy="31" r="1.8" fill="#1C1917" />
      <path d="M42 35C44 37.5 46 37.5 48 35" stroke="#1C1917" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="33" cy="34" r="2.6" fill="#FFE0D6" />
      <circle cx="57" cy="34" r="2.6" fill="#FFE0D6" />
    </motion.g>
  </svg>
);

export const DoodleLoop: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#7E57C2',
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 110 42"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M4 28C16 28 24 8 34 8C42 8 44 30 34 32C25 34 26 14 48 16C66 18 70 30 82 26C92 23 98 14 106 16"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(0.2, 0.9)}
    />
  </svg>
);

export const DoodleHeart: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 32 30"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M16 26C6 18 4 11 9 7C12.5 4.2 15.5 7 16 9C16.5 7 19.5 4.2 23 7C28 11 26 18 16 26Z"
      fill="#EAE0FF"
      stroke="#7E57C2"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ scale: 0.6, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 16 }}
    />
  </svg>
);

export const DoodleBookmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 38 66"
    fill="none"
    className={`pointer-events-none ${className}`}
  >
    <motion.path
      d="M10 18V46C10 53 15 58 20 58C26 58 30 53 30 46V16C30 9 25 6 19 6C14 6 11 10 11 15V40C11 45 14 48 18 48C22 48 25 45 25 40V20"
      stroke="#1C1917"
      strokeWidth="2.6"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={drawTransition(0.2, 0.85)}
    />
  </svg>
);
