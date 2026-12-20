import React from 'react';
import { motion } from 'motion/react';
import { HighlighterMark } from './ScribblePrimitives.tsx';
import {
  DoodleCloud,
  DoodleCoffee,
  DoodleDice,
  DoodleLoop,
  DoodleSparkles,
} from './NotebookDoodles.tsx';

interface HeroBoardProps {
  compactTenure: string;
  nonInternTenure: string;
  internshipTenure: string;
}

export const HeroBoard: React.FC<HeroBoardProps> = ({
  compactTenure,
  nonInternTenure,
  internshipTenure,
}) => {
  return (
    <section className="relative pt-16 sm:pt-20 md:pt-28 pb-14 md:pb-16 px-5 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-8 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-hand font-bold text-ink leading-[0.95] tracking-tight mb-4"
            style={{ fontSize: 'clamp(3.35rem, 8.5vw, 6.4rem)', textWrap: 'balance' }}
          >
            Oh, hello!{' '}
            <span className="block sm:inline">
              You{' '}
              <HighlighterMark color="#EAE0FF" delay={0.35}>
                found me.
              </HighlighterMark>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-xl md:text-2xl font-medium text-ink mb-5 sm:mb-6"
          >
            Welcome aboard, my name is{' '}
            <span className="font-hand text-3xl md:text-[2.1rem] font-bold text-lilac">Easha</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-pencil leading-relaxed space-y-2.5 max-w-2xl"
          >
            <p>
              By day, I build thoughtful backend systems and dive into the ever-evolving world of AI.
            </p>
            <p>
              By choice, I&apos;m exploring fictional worlds and testing my luck to collect a few
              pixels along the way.
            </p>
            <p className="font-hand text-[1.85rem] sm:text-3xl text-ink font-semibold pt-1">
              Welcome to my little corner of the internet.
            </p>
          </motion.div>
        </div>

        {/* Playful freehand doodles — visible on mobile, tablet, and desktop */}
        <div
          aria-hidden="true"
          className="lg:col-span-4 relative flex flex-wrap items-center justify-center gap-4 sm:gap-6 py-2 lg:py-0 lg:block lg:h-[320px] select-none pointer-events-none"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            className="lg:absolute lg:top-2 lg:left-6"
          >
            <DoodleCloud className="w-20 h-12 sm:w-24 sm:h-14 lg:w-28 lg:h-16" delay={0.3} />
          </motion.div>

          <DoodleSparkles className="w-11 h-10 sm:w-14 sm:h-12 lg:w-16 lg:h-14 lg:absolute lg:top-0 lg:right-10" />

          <motion.div
            animate={{ rotate: [-3, 2, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="lg:absolute lg:top-20 lg:right-4"
          >
            <DoodleCoffee className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28" delay={0.45} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 5, 0], rotate: [2, -4, 2] }}
            transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
            className="lg:absolute lg:bottom-8 lg:left-12"
          >
            <DoodleDice className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20" delay={0.6} />
          </motion.div>

          <DoodleLoop className="w-20 h-9 sm:w-24 sm:h-10 lg:w-28 lg:h-12 lg:absolute lg:bottom-4 lg:right-14 -rotate-6" />

          <DoodleSparkles
            className="w-10 h-9 sm:w-12 sm:h-11 lg:absolute lg:bottom-24 lg:left-0"
            color="#D97706"
          />
        </div>
      </div>

      {/* Experience breakdown strip below the dotted line */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 sm:mt-14 pt-6 border-t-2 border-dashed border-ink/25 grid grid-cols-1 sm:grid-cols-3 gap-6"
      >
        <div>
          <p className="text-xs text-pencil mb-1">Total Experience</p>
          <p className="font-mono text-2xl font-semibold text-ink tabular-nums">{compactTenure}</p>
        </div>
        <div>
          <p className="text-xs text-pencil mb-1">Full-Time (Non-Internship)</p>
          <p className="font-mono text-2xl font-semibold text-lilac tabular-nums">{nonInternTenure}</p>
        </div>
        <div>
          <p className="text-xs text-pencil mb-1">Internship</p>
          <p className="font-mono text-2xl font-semibold text-ink tabular-nums">{internshipTenure}</p>
        </div>
      </motion.div>
    </section>
  );
};
