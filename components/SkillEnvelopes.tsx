import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Container,
  Database,
  FlaskConical,
  GitBranch,
  MailOpen,
  Network,
  Server,
  Workflow,
  X,
} from 'lucide-react';
import { SkillCategory } from '../types.ts';
import { HandUnderline, PushPin, WashiTape } from './ScribblePrimitives.tsx';

type FlapShape = 'rounded' | 'classic' | 'diagonal' | 'flat' | 'pointed' | 'notched';
type TextureKind = 'plain' | 'ruled' | 'grid' | 'dots' | 'airmail' | 'stitched';
type SealKind =
  | 'wax-lilac'
  | 'wax-sage'
  | 'stamp'
  | 'pin-amber'
  | 'pin-lilac'
  | 'tape-sage'
  | 'tape-lilac'
  | 'label'
  | 'tie-button'
  | 'postage';

interface EnvelopeStyle {
  paperBg: string;
  flapBg: string;
  liningBg: string;
  accent: string;
  accentSoft: string;
  flapShape: FlapShape;
  texture: TextureKind;
  seal: SealKind;
  tilt: number;
  tag: string;
}

const ENVELOPE_STYLES: EnvelopeStyle[] = [
  {
    paperBg: '#EAE0FF',
    flapBg: '#DFD2FC',
    liningBg: '#F6F2FF',
    accent: '#7E57C2',
    accentSoft: '#D7C5F8',
    flapShape: 'rounded',
    texture: 'dots',
    seal: 'wax-lilac',
    tilt: -1.5,
    tag: 'AI & LLM',
  },
  {
    paperBg: '#E3F1D8',
    flapBg: '#D4E8C4',
    liningBg: '#F4FAF0',
    accent: '#4A7350',
    accentSoft: '#C6DFB6',
    flapShape: 'classic',
    texture: 'ruled',
    seal: 'stamp',
    tilt: 1.2,
    tag: 'CODE',
  },
  {
    paperBg: '#FFFDF7',
    flapBg: '#F5F0E3',
    liningBg: '#FFFFFF',
    accent: '#7E57C2',
    accentSoft: '#EAE0FF',
    flapShape: 'classic',
    texture: 'airmail',
    seal: 'postage',
    tilt: -0.8,
    tag: 'API',
  },
  {
    paperBg: '#EFECE2',
    flapBg: '#E3DEC9',
    liningBg: '#FAF8F2',
    accent: '#4A7350',
    accentSoft: '#DCEAD3',
    flapShape: 'flat',
    texture: 'grid',
    seal: 'pin-amber',
    tilt: 1.35,
    tag: 'ARCH',
  },
  {
    paperBg: '#F2ECFE',
    flapBg: '#E5DCFA',
    liningBg: '#FBF9FF',
    accent: '#7E57C2',
    accentSoft: '#DCD0F7',
    flapShape: 'diagonal',
    texture: 'plain',
    seal: 'wax-sage',
    tilt: -1.1,
    tag: 'ASYNC',
  },
  {
    paperBg: '#D8F0DE',
    flapBg: '#C6E7CE',
    liningBg: '#F1FAF3',
    accent: '#3F6B4C',
    accentSoft: '#BCE0C5',
    flapShape: 'rounded',
    texture: 'stitched',
    seal: 'label',
    tilt: 0.9,
    tag: 'DATA',
  },
  {
    paperBg: '#EDE5D4',
    flapBg: '#E1D6BF',
    liningBg: '#F8F4EC',
    accent: '#57534E',
    accentSoft: '#DDD3BE',
    flapShape: 'pointed',
    texture: 'plain',
    seal: 'tie-button',
    tilt: -1.3,
    tag: 'INFRA',
  },
  {
    paperBg: '#F9F6EE',
    flapBg: '#EDE8DA',
    liningBg: '#FFFDF7',
    accent: '#7E57C2',
    accentSoft: '#EAE0FF',
    flapShape: 'rounded',
    texture: 'dots',
    seal: 'tape-lilac',
    tilt: 1.1,
    tag: 'CLOUD',
  },
  {
    paperBg: '#EBF3E3',
    flapBg: '#DCEAD0',
    liningBg: '#F7FAF3',
    accent: '#4A7350',
    accentSoft: '#CFE3BF',
    flapShape: 'notched',
    texture: 'ruled',
    seal: 'pin-lilac',
    tilt: -0.9,
    tag: 'QA',
  },
  {
    paperBg: '#E8E2F2',
    flapBg: '#DAD1E8',
    liningBg: '#F5F2FA',
    accent: '#7E57C2',
    accentSoft: '#D1C4E8',
    flapShape: 'diagonal',
    texture: 'grid',
    seal: 'tape-sage',
    tilt: 1.45,
    tag: 'GIT',
  },
];

const getSkillIcon = (iconName: string, className = 'w-4 h-4') => {
  switch (iconName) {
    case 'fa-brain':
      return <Brain className={className} />;
    case 'fa-code':
      return <Code2 className={className} />;
    case 'fa-server':
      return <Server className={className} />;
    case 'fa-network-wired':
      return <Network className={className} />;
    case 'fa-arrows-rotate':
      return <Workflow className={className} />;
    case 'fa-database':
      return <Database className={className} />;
    case 'fa-cubes':
      return <Container className={className} />;
    case 'fa-cloud':
      return <Cloud className={className} />;
    case 'fa-vial':
      return <FlaskConical className={className} />;
    case 'fa-code-branch':
      return <GitBranch className={className} />;
    default:
      return <Brain className={className} />;
  }
};

const getTextureStyle = (texture: TextureKind, paperBg: string): React.CSSProperties => {
  switch (texture) {
    case 'ruled':
      return {
        backgroundColor: paperBg,
        backgroundImage:
          'repeating-linear-gradient(to bottom, transparent 0px, transparent 17px, rgba(28, 25, 23, 0.065) 17px, rgba(28, 25, 23, 0.065) 18px)',
      };
    case 'grid':
      return {
        backgroundColor: paperBg,
        backgroundImage:
          'linear-gradient(to right, rgba(28, 25, 23, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 25, 23, 0.055) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      };
    case 'dots':
      return {
        backgroundColor: paperBg,
        backgroundImage: 'radial-gradient(rgba(28, 25, 23, 0.14) 1px, transparent 1px)',
        backgroundSize: '12px 12px',
      };
    case 'airmail':
      return {
        backgroundColor: paperBg,
      };
    case 'stitched':
      return {
        backgroundColor: paperBg,
      };
    default:
      return { backgroundColor: paperBg };
  }
};

const getFlapPath = (shape: FlapShape): string => {
  switch (shape) {
    case 'rounded':
      return 'M 0 0 L 100 0 L 100 26 Q 50 100 0 26 Z';
    case 'diagonal':
      return 'M 0 0 L 100 0 L 100 40 L 28 84 L 0 22 Z';
    case 'flat':
      return 'M 0 0 L 100 0 L 82 68 L 18 68 Z';
    case 'pointed':
      return 'M 0 0 L 100 0 L 100 10 L 50 92 L 0 10 Z';
    case 'notched':
      return 'M 0 0 L 100 0 L 100 32 L 76 62 L 62 52 L 50 68 L 38 52 L 24 62 L 0 32 Z';
    case 'classic':
    default:
      return 'M 0 0 L 100 0 L 50 82 Z';
  }
};

const getFlapStrokePath = (shape: FlapShape): string => {
  switch (shape) {
    case 'rounded':
      return 'M 0 26 Q 50 100 100 26';
    case 'diagonal':
      return 'M 0 22 L 28 84 L 100 40';
    case 'flat':
      return 'M 0 0 L 18 68 L 82 68 L 100 0';
    case 'pointed':
      return 'M 0 10 L 50 92 L 100 10';
    case 'notched':
      return 'M 0 32 L 24 62 L 38 52 L 50 68 L 62 52 L 76 62 L 100 32';
    case 'classic':
    default:
      return 'M 0 0 L 50 82 L 100 0';
  }
};

const EnvelopeSeal: React.FC<{
  seal: SealKind;
  accent: string;
  tag: string;
  icon: string;
}> = ({ seal, accent, tag, icon }) => {
  if (seal === 'wax-lilac') {
    return (
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full border-2 border-ink bg-[#7E57C2] text-sheet flex items-center justify-center shadow-[0_2px_0_rgba(28,25,23,0.45)]"
      >
        {getSkillIcon(icon, 'w-3.5 h-3.5')}
      </span>
    );
  }
  if (seal === 'wax-sage') {
    return (
      <span
        aria-hidden="true"
        className="w-8 h-8 rounded-full border-2 border-ink bg-[#5C8362] text-sheet flex items-center justify-center shadow-[0_2px_0_rgba(28,25,23,0.45)]"
      >
        {getSkillIcon(icon, 'w-3.5 h-3.5')}
      </span>
    );
  }
  if (seal === 'stamp') {
    return (
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-full border-2 border-dashed border-ink/75 bg-sheet/80 text-ink flex items-center justify-center -rotate-12 font-mono text-[9px] font-bold tracking-tight"
      >
        {tag}
      </span>
    );
  }
  if (seal === 'pin-amber') {
    return <PushPin color="amber" />;
  }
  if (seal === 'pin-lilac') {
    return <PushPin color="blue" />;
  }
  if (seal === 'tape-sage') {
    return (
      <span
        aria-hidden="true"
        className="block h-5 w-14 -rotate-3 border-x border-dashed border-ink/25 shadow-sm"
        style={{
          background:
            'repeating-linear-gradient(-45deg, rgba(216,243,220,0.9), rgba(216,243,220,0.9) 5px, rgba(74,115,80,0.16) 5px, rgba(74,115,80,0.16) 7px)',
        }}
      />
    );
  }
  if (seal === 'tape-lilac') {
    return <WashiTape variant="blue" className="!h-5 !w-14 rotate-3" />;
  }
  if (seal === 'label') {
    return (
      <span
        aria-hidden="true"
        className="px-2 py-0.5 bg-sheet border-2 border-ink rounded-[2px] text-[9px] font-mono font-bold text-ink shadow-ink-sm rotate-2"
      >
        {tag}
      </span>
    );
  }
  if (seal === 'tie-button') {
    return (
      <span
        aria-hidden="true"
        className="w-7 h-7 rounded-full border-2 border-ink bg-[#1C1917] flex items-center justify-center shadow-[0_2px_0_rgba(28,25,23,0.3)]"
      >
        <span className="w-2 h-2 rounded-full bg-[#EDE5D4]" />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="px-1.5 py-1 bg-sheet border-2 border-ink outline-1 outline-dashed outline-ink/30 -outline-offset-4 text-[9px] font-mono font-semibold text-ink flex items-center gap-1"
      style={{ color: accent }}
    >
      {getSkillIcon(icon, 'w-3 h-3')}
      <span>{tag}</span>
    </span>
  );
};

interface SkillEnvelopesProps {
  categories: SkillCategory[];
}

export const SkillEnvelopes: React.FC<SkillEnvelopesProps> = ({ categories }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeCategory = openIndex !== null ? categories[openIndex] : null;
  const activeStyle = openIndex !== null ? ENVELOPE_STYLES[openIndex % ENVELOPE_STYLES.length] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenIndex(null);
      } else if (e.key === 'ArrowRight') {
        setOpenIndex((prev) => (prev === null ? 0 : (prev + 1) % categories.length));
      } else if (e.key === 'ArrowLeft') {
        setOpenIndex((prev) =>
          prev === null ? 0 : (prev - 1 + categories.length) % categories.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openIndex, categories.length]);

  const handleToggleEnvelope = (idx: number) => {
    setShowAll(false);
    setOpenIndex((prev) => {
      const next = prev === idx ? null : idx;
      if (next !== null) {
        window.requestAnimationFrame(() => {
          stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      return next;
    });
  };

  const handleToggleAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (next) setOpenIndex(null);
      return next;
    });
  };

  const stepEnvelope = (delta: number) => {
    setOpenIndex((prev) => {
      if (prev === null) return 0;
      return (prev + delta + categories.length) % categories.length;
    });
  };

  return (
    <div>
      {/* Quiet instruction + single Open-all utility toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <p className="text-sm text-pencil">
          {showAll
            ? 'Showing every note flat on the desk.'
            : 'Click any envelope to break the seal and pull out the full note.'}
        </p>

        <button
          type="button"
          onClick={handleToggleAll}
          className="self-start sm:self-auto sketch-btn bg-sheet hover:bg-sticky-sage px-4 py-2 text-xs font-semibold text-ink inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <MailOpen className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{showAll ? 'Fold into envelopes' : 'Open all notes'}</span>
        </button>
      </div>

      {/* Expanded Open-Envelope Letter Stage */}
      <div ref={stageRef} className="scroll-mt-24">
        <AnimatePresence mode="wait">
          {!showAll && activeCategory && activeStyle && openIndex !== null && (
            <motion.div
              key={activeCategory.title}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-12 pt-16 sm:pt-20 overflow-visible"
              aria-live="polite"
            >
              {/* Envelope back shell */}
              <div
                className="relative border-2 border-ink rounded-[4px] shadow-note-lift"
                style={{
                  ...getTextureStyle(activeStyle.texture, activeStyle.paperBg),
                  perspective: '1100px',
                }}
              >
                {/* Air-mail accent band on top if airmail */}
                {activeStyle.texture === 'airmail' && (
                  <div
                    aria-hidden="true"
                    className="h-2 w-full border-b border-ink/20"
                    style={{
                      background:
                        'repeating-linear-gradient(-45deg, #7E57C2 0px, #7E57C2 12px, #FFFDF7 12px, #FFFDF7 20px, #5C8362 20px, #5C8362 32px, #FFFDF7 32px, #FFFDF7 40px)',
                    }}
                  />
                )}

                {/* Animated Hinged Flap Flipping Open Upward */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[2px] -left-[2px] -right-[2px] h-16 sm:h-20 origin-top z-0"
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: -175 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="w-full h-full overflow-visible"
                  >
                    <path
                      d={getFlapPath(activeStyle.flapShape)}
                      fill={activeStyle.liningBg}
                      stroke="#1C1917"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </motion.div>

                {/* Crisp rising letter card */}
                <div className="relative z-10 px-3 sm:px-7 pt-5 sm:pt-7 pb-10">
                  <motion.div
                    initial={{ y: 42, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="sketch-box bg-sheet shadow-ink p-6 sm:p-8"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-dashed border-ink/15">
                      <div className="flex items-start gap-4">
                        <span
                          className="w-11 h-11 rounded-md border-2 border-ink flex items-center justify-center text-ink shrink-0 shadow-ink-sm mt-0.5"
                          style={{ backgroundColor: activeStyle.accentSoft }}
                        >
                          {getSkillIcon(activeCategory.icon, 'w-5 h-5')}
                        </span>
                        <div>
                          <p className="font-mono text-xs text-pencil tabular-nums mb-1">
                            {String(openIndex + 1).padStart(2, '0')} / {categories.length}
                            <span aria-hidden="true"> · </span>
                            {activeCategory.skills.length}{' '}
                            {activeCategory.skills.length === 1 ? 'skill' : 'skills'}
                          </p>
                          <h3 className="font-hand text-3xl sm:text-5xl font-bold text-ink leading-[1.05] inline-block">
                            {activeCategory.title}
                            <HandUnderline color={activeStyle.accent} className="mt-1" />
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => stepEnvelope(-1)}
                          aria-label="Previous skill envelope"
                          className="w-9 h-9 border-2 border-ink rounded-md bg-paper hover:bg-sticky-lavender flex items-center justify-center text-ink shadow-ink-sm transition-transform active:translate-y-0.5 cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepEnvelope(1)}
                          aria-label="Next skill envelope"
                          className="w-9 h-9 border-2 border-ink rounded-md bg-paper hover:bg-sticky-sage flex items-center justify-center text-ink shadow-ink-sm transition-transform active:translate-y-0.5 cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpenIndex(null)}
                          aria-label="Close envelope"
                          className="px-3 h-9 border-2 border-ink rounded-md bg-paper hover:bg-ink hover:text-sheet text-xs font-semibold text-ink inline-flex items-center gap-1.5 shadow-ink-sm transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Close</span>
                        </button>
                      </div>
                    </div>

                    {/* Full skills list */}
                    <ul
                      className={`mt-6 grid gap-x-8 gap-y-2.5 ${
                        activeCategory.skills.length >= 5
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : activeCategory.skills.length >= 3
                            ? 'grid-cols-1 sm:grid-cols-2'
                            : 'grid-cols-1 sm:grid-cols-2 max-w-xl'
                      }`}
                    >
                      {activeCategory.skills.map((skill, sIdx) => (
                        <motion.li
                          key={skill}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.25,
                            delay: 0.2 + sIdx * 0.035,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="flex items-start gap-2.5 py-2 border-b border-ink/10 text-sm sm:text-[15px] text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="font-hand text-xl font-bold leading-none mt-0.5 shrink-0"
                            style={{ color: activeStyle.accent }}
                          >
                            ~
                          </span>
                          <span className="font-medium leading-snug">{skill}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Envelope front pocket lip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-6 z-20 overflow-hidden rounded-b-[2px]"
                  style={{ backgroundColor: activeStyle.paperBg }}
                >
                  <svg
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                    className="w-full h-full opacity-25"
                  >
                    <path d="M 0 20 L 20 0 L 80 0 L 100 20" fill="none" stroke="#1C1917" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <div className="absolute inset-x-0 top-0 border-t-2 border-ink/30" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desk View: 10 Unique Closed / Openable Envelopes OR Flat-Lay All Lists */}
      <AnimatePresence mode="wait">
        {showAll ? (
          <motion.div
            key="all-notes"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-x-6"
          >
            {categories.map((cat, idx) => {
              const style = ENVELOPE_STYLES[idx % ENVELOPE_STYLES.length];
              return (
                <div key={cat.title} className="break-inside-avoid pt-3 pb-4">
                  <div
                    className="relative sketch-box shadow-ink p-6 flex flex-col"
                    style={getTextureStyle(style.texture, style.paperBg)}
                  >
                    {style.texture === 'stitched' && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 border border-dashed border-ink/25 rounded-[3px]"
                      />
                    )}
                    <div className="flex items-start gap-3 mb-3">
                      <span
                        className="w-9 h-9 rounded-md border-2 border-ink bg-sheet flex items-center justify-center text-ink shrink-0 shadow-ink-sm mt-0.5"
                      >
                        {getSkillIcon(cat.icon, 'w-4 h-4')}
                      </span>
                      <div>
                        <p className="font-mono text-[11px] text-pencil tabular-nums">
                          {String(idx + 1).padStart(2, '0')} · {cat.skills.length}{' '}
                          {cat.skills.length === 1 ? 'skill' : 'skills'}
                        </p>
                        <h3 className="font-hand text-[1.7rem] font-bold text-ink leading-[1.06]">
                          {cat.title}
                        </h3>
                      </div>
                    </div>
                    <ul className="space-y-1.5 pt-3 border-t-2 border-dashed border-ink/20">
                      {cat.skills.map((skill) => (
                        <li
                          key={skill}
                          className="text-sm text-ink py-0.5 flex items-start gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="font-hand text-lg leading-none mt-0.5 shrink-0"
                            style={{ color: style.accent }}
                          >
                            ~
                          </span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="envelopes-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-8"
          >
            {categories.map((cat, idx) => {
              const style = ENVELOPE_STYLES[idx % ENVELOPE_STYLES.length];
              const isOpen = openIndex === idx;

              return (
                <motion.button
                  key={cat.title}
                  type="button"
                  onClick={() => handleToggleEnvelope(idx)}
                  aria-expanded={isOpen}
                  initial={{ opacity: 0, y: 16, rotate: style.tilt }}
                  whileInView={{ opacity: 1, y: 0, rotate: isOpen ? 0 : style.tilt }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
                  whileTap={{ scale: 0.985 }}
                  animate={{ rotate: isOpen ? 0 : style.tilt, y: isOpen ? -4 : 0 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className={`group relative text-left flex flex-col w-full min-h-[196px] border-2 border-ink rounded-[4px] cursor-pointer focus-visible:outline-2 focus-visible:outline-lilac ${
                    isOpen ? 'shadow-note-lift ring-2 ring-lilac/60 ring-offset-2 ring-offset-paper' : 'shadow-ink hover:shadow-note-lift'
                  }`}
                  style={{
                    ...getTextureStyle(style.texture, style.paperBg),
                    perspective: '700px',
                  }}
                >
                  {/* Peeking white letter sheet that pops up on hover / when open */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-3 right-3 top-1 h-12 border-2 border-ink bg-sheet rounded-t-[2px] transition-transform duration-300 ease-out z-0 ${
                      isOpen ? '-translate-y-4' : 'translate-y-1 group-hover:-translate-y-2'
                    }`}
                  >
                    <span className="block mx-3 mt-2.5 h-[2px] w-2/3 bg-ink/15 rounded" />
                    <span className="block mx-3 mt-1.5 h-[2px] w-1/2 bg-ink/10 rounded" />
                  </span>

                  {/* Subtle stitched inner border for stitched envelope */}
                  {style.texture === 'stitched' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 border border-dashed border-ink/30 rounded-[2px] z-20"
                    />
                  )}

                  {/* Air-mail striped trim for airmail envelope */}
                  {style.texture === 'airmail' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2 z-20 border-t border-ink/20 rounded-b-[2px]"
                      style={{
                        background:
                          'repeating-linear-gradient(-45deg, #7E57C2 0px, #7E57C2 8px, #FFFDF7 8px, #FFFDF7 14px, #5C8362 14px, #5C8362 22px, #FFFDF7 22px, #FFFDF7 28px)',
                      }}
                    />
                  )}

                  {/* Envelope Flap — hinges smoothly upward in 3D when open */}
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-[1px] -left-[1px] -right-[1px] h-[72px] origin-top z-20"
                    animate={{ rotateX: isOpen ? -160 : 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="w-full h-full block"
                    >
                      <path
                        d={getFlapPath(style.flapShape)}
                        fill={isOpen ? style.liningBg : style.flapBg}
                      />
                      <path
                        d={getFlapStrokePath(style.flapShape)}
                        fill="none"
                        stroke="#1C1917"
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </motion.div>

                  {/* Center Seal / Fastener on Flap Tip */}
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ${
                      isOpen
                        ? 'top-1 opacity-0 scale-75 pointer-events-none'
                        : style.seal === 'tape-sage' || style.seal === 'tape-lilac'
                          ? '-top-2.5'
                          : style.flapShape === 'flat'
                            ? 'top-9'
                            : 'top-10'
                    }`}
                  >
                    <EnvelopeSeal
                      seal={style.seal}
                      accent={style.accent}
                      tag={style.tag}
                      icon={cat.icon}
                    />
                  </span>

                  {/* Envelope Back Inner Side-Fold Lines */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 w-full h-full z-10 opacity-15"
                  >
                    <path d="M 0 100 L 42 56" stroke="#1C1917" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                    <path d="M 100 100 L 58 56" stroke="#1C1917" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  </svg>

                  {/* Front Pocket Label — cleanly placed below the flap so title is always legible */}
                  <div className="relative z-10 mt-auto px-3.5 pt-[78px] pb-4 flex flex-col justify-between flex-grow">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink/70 tabular-nums mb-1.5">
                      <span>{String(idx + 1).padStart(2, '0')}</span>
                      <span>
                        {cat.skills.length} {cat.skills.length === 1 ? 'skill' : 'skills'}
                      </span>
                    </div>

                    <h3 className="font-hand text-[1.42rem] xl:text-[1.52rem] font-bold text-ink leading-[1.05] break-words">
                      {cat.title}
                    </h3>

                    <span
                      className="mt-2.5 text-[11px] font-semibold tracking-tight inline-flex items-center gap-1"
                      style={{ color: style.accent }}
                    >
                      {isOpen ? 'Reading note · click to close' : 'Open note →'}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
