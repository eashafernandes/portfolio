import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { MapPin, Calendar } from 'lucide-react';
import { Experience } from '../types.ts';
import { PushPin, ScribbleHighlight, SpiralHoles, WashiTape } from './ScribblePrimitives.tsx';

const calculateTenure = (period: string) => {
  if (!period || typeof period !== 'string') return '';
  const parts = period.split(/\s*[\u2013\u2014-]\s*/);
  if (parts.length < 1) return '';

  const startStr = parts[0]?.trim();
  const endStr = parts[1]?.trim() || 'Present';

  const parseDate = (str: string) => {
    if (!str || str.toLowerCase() === 'present') return new Date();
    const dateParts = str.split(/\s+/);
    if (dateParts.length === 2) {
      const month = dateParts[0].replace(/^sept$/i, 'Sep');
      return new Date(`${month} 1, ${dateParts[1]}`);
    }
    if (dateParts.length === 1) return new Date(`January 1, ${dateParts[0]}`);
    return new Date();
  };

  const start = parseDate(startStr);
  const end = parseDate(endStr);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return '';

  let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  months = Math.max(1, months + 1);

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const yPart = years > 0 ? `${years}y` : '';
  const mPart = remainingMonths > 0 ? `${remainingMonths}m` : years === 0 ? '1m' : '';
  return `${yPart} ${mPart}`.trim();
};

const EntrySpread: React.FC<{ exp: Experience; index: number }> = ({ exp, index }) => {
  const orderedTimeline = useMemo(() => [...(exp.roleHistory || [])].reverse(), [exp.roleHistory]);
  const hasMultipleRoles = orderedTimeline.length > 1;

  const totalTenure = useMemo(() => {
    return calculateTenure(exp.period);
  }, [exp.period]);

  const pinColors: Array<'red' | 'blue' | 'amber'> = ['red', 'blue', 'amber'];
  const tapeVariants: Array<'yellow' | 'blue' | 'coral'> = ['yellow', 'blue', 'coral'];

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-9 sm:pl-14 pb-14 last:pb-2"
    >
      {/* Vertical hand-drawn dashed ink timeline spine */}
      <div
        aria-hidden="true"
        className="absolute left-[11px] sm:left-[17px] top-6 bottom-0 w-0 border-l-2 border-dashed border-ink/35"
      />

      {/* Pushpin milestone */}
      <div className="absolute left-1 sm:left-2.5 top-5 z-10">
        <PushPin color={pinColors[index % pinColors.length]} />
      </div>

      {/* Notebook Spread Card */}
      <div className="relative sketch-box notebook-ruled shadow-ink overflow-hidden">
        <WashiTape
          variant={tapeVariants[index % tapeVariants.length]}
          className="absolute -top-2.5 right-10 rotate-3 z-20"
        />

        <div className="flex flex-col md:flex-row">
          {/* Left spiral margin column */}
          <div className="hidden sm:flex flex-col items-center justify-between w-12 shrink-0 py-8 border-r border-vermilion/25 bg-[#FAF6EC]/85">
            <SpiralHoles count={4} />
          </div>

          <div className="flex-1 p-6 sm:p-8 md:p-9">
            {/* Header row */}
            <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-5 border-b-2 border-dashed border-ink/15">
              <div>
                <h3 className="font-hand text-4xl sm:text-[2.6rem] font-bold text-ink leading-none mb-2">
                  {exp.company}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-pencil">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {exp.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>
              </div>

              <div className="font-mono text-sm font-semibold text-lilac tabular-nums whitespace-nowrap shrink-0">
                {totalTenure} total
              </div>
            </div>

            {/* Role Designation — single scribble highlight OR newest-to-oldest timeline note */}
            <div className="mt-5 mb-6">
              {hasMultipleRoles ? (
                <div>
                  <p className="font-hand text-xl font-bold text-pencil mb-3 -rotate-[0.6deg] inline-block">
                    Role timeline
                  </p>
                  <ol className="relative space-y-4 pl-6">
                    {/* Connecting dashed spine inside the role timeline note */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[7px] top-2.5 bottom-2.5 w-0 border-l-2 border-dashed border-ink/30"
                    />
                    {orderedTimeline.map((item, i) => {
                      const isLatest = i === 0;
                      const highlightColor = isLatest ? '#D5C0FA' : '#F1EBFE';
                      const roleTenure = calculateTenure(item.period);
                      return (
                        <motion.li
                          key={item.role}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.3,
                            delay: i * 0.08,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="relative"
                        >
                          <span
                            aria-hidden="true"
                            className={`absolute -left-6 top-2 h-4 w-4 rounded-full border-2 border-ink ${
                              isLatest ? 'bg-lilac' : 'bg-sticky-lavender'
                            }`}
                          />
                          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                            <ScribbleHighlight
                              color={highlightColor}
                              variant={(i % 3) as 0 | 1 | 2}
                              delay={0.1 + i * 0.08}
                              className={`text-sm sm:text-[15px] ${
                                isLatest ? 'font-bold text-ink' : 'font-medium text-ink/85'
                              }`}
                            >
                              {item.role}
                            </ScribbleHighlight>
                            <span className="font-mono text-xs text-pencil tabular-nums">
                              {item.period}
                              {roleTenure ? ` · ${roleTenure}` : ''}
                            </span>
                          </div>
                        </motion.li>
                      );
                    })}
                  </ol>
                </div>
              ) : (
                orderedTimeline[0] && (
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <ScribbleHighlight
                      color="#D5C0FA"
                      variant={(index % 3) as 0 | 1 | 2}
                      className="font-bold text-sm sm:text-[15px] text-ink"
                    >
                      {orderedTimeline[0].role}
                    </ScribbleHighlight>
                    <span className="font-mono text-xs text-pencil tabular-nums">
                      {orderedTimeline[0].period}
                    </span>
                  </div>
                )
              )}
            </div>

            {/* Contributions list */}
            <ul className="space-y-3.5 mb-7">
              {exp.description.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[15px] leading-relaxed text-ink/90">
                  <span
                    aria-hidden="true"
                    className="font-hand text-xl font-bold text-lilac leading-6 shrink-0"
                  >
                    →
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Clean unboxed skill metadata */}
            <p className="text-xs font-mono text-pencil pt-4 border-t border-ink/10">
              {exp.skills.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const CareerNotebook: React.FC<{ experiences: Experience[] }> = ({ experiences }) => (
  <div className="relative mt-10">
    {experiences.map((exp, i) => (
      <EntrySpread key={exp.company} exp={exp} index={i} />
    ))}
  </div>
);
