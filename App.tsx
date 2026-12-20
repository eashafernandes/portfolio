import React, { useMemo, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Brain,
  Check,
  Copy,
  Database,
  FlaskConical,
  GraduationCap,
  Mail,
  Server,
} from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from './data.ts';
import { Certification, EducationItem, Project, SkillCategory } from './types.ts';
import { HeroBoard } from './components/HeroBoard.tsx';
import { CareerNotebook } from './components/CareerNotebook.tsx';
import { ProjectModal } from './components/ProjectModal.tsx';
import {
  HandUnderline,
  HighlighterMark,
  PaperMarquee,
  PushPin,
  SpiralHoles,
  WashiTape,
} from './components/ScribblePrimitives.tsx';
import {
  DoodleBookmark,
  DoodleHeart,
  DoodleLightbulb,
  DoodleLoop,
  DoodlePaperPlane,
  DoodleSparkles,
} from './components/NotebookDoodles.tsx';

const STICKY_COLORS = ['#FEF3A8', '#EAE0FF', '#D8F3DC', '#FFE0D6'];
const STICKY_ROTATIONS = [-1.4, 1.2, -0.9, 1.5];
const PIN_COLORS: Array<'red' | 'blue' | 'amber' | 'ink'> = ['red', 'blue', 'amber', 'ink'];
const TAPE_VARIANTS: Array<'yellow' | 'blue' | 'coral'> = ['yellow', 'blue', 'coral'];

const getSkillIcon = (iconName: string) => {
  switch (iconName) {
    case 'fa-brain':
      return <Brain className="w-5 h-5" />;
    case 'fa-server':
      return <Server className="w-5 h-5" />;
    case 'fa-database':
      return <Database className="w-5 h-5" />;
    case 'fa-vial':
      return <FlaskConical className="w-5 h-5" />;
    default:
      return <Brain className="w-5 h-5" />;
  }
};

// Slim scroll-drawn ink progress bar along the top edge (no navbar)
const ScrollProgressLine: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-lilac origin-left pointer-events-none"
      style={{ scaleX: smoothProgress }}
    />
  );
};

const EducationCard: React.FC<{ edu: EducationItem; index: number }> = ({ edu, index }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
      className="relative flex-1 sketch-box bg-sheet shadow-ink overflow-hidden flex items-stretch"
    >
      {/* Left punched spiral strip */}
      <div className="hidden sm:flex flex-col justify-center items-center w-9 shrink-0 border-r border-vermilion/25 bg-[#FAF6EC] py-5">
        <SpiralHoles count={3} />
      </div>

      <div className="flex-1 p-6 flex flex-col sm:flex-row gap-5 items-center sm:items-start">
        <div className="w-14 h-14 shrink-0 rounded-md border-2 border-ink bg-white flex items-center justify-center p-2 shadow-ink-sm overflow-hidden">
          {!imgFailed && edu.logo ? (
            <img
              src={edu.logo}
              alt={edu.school}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-full object-contain"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <GraduationCap className="w-7 h-7 text-lilac" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 text-center sm:text-left min-w-0">
          <div className="flex items-start justify-center sm:justify-between gap-2 mb-1">
            <h4 className="text-base font-bold text-ink leading-snug">{edu.degree}</h4>
            {edu.link && (
              <a
                href={edu.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${edu.school}`}
                className="text-pencil hover:text-lilac transition-colors shrink-0 p-0.5"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
          <p className="text-sm text-pencil font-medium mb-1.5">{edu.school}</p>
          <p className="font-mono text-xs text-ink/65 tabular-nums">{edu.period}</p>
        </div>
      </div>
    </motion.div>
  );
};

const CertificationStickyNote: React.FC<{ cert: Certification; index: number }> = ({
  cert,
  index,
}) => {
  const bg = STICKY_COLORS[index % STICKY_COLORS.length];
  const baseRotate = STICKY_ROTATIONS[index % STICKY_ROTATIONS.length];
  const pinColor = PIN_COLORS[index % PIN_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: baseRotate }}
      whileInView={{ opacity: 1, y: 0, rotate: baseRotate }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5, rotate: 0, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      style={{ backgroundColor: bg }}
      className="sticky-curl relative flex-1 border-2 border-ink rounded-[2px] shadow-note hover:shadow-note-lift p-6 pt-7 flex flex-col justify-between transition-shadow"
    >
      <div className="absolute -top-2 left-1/2 -translate-x-1/2">
        <PushPin color={pinColor} />
      </div>

      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink/70 tabular-nums">
          <Award className="w-3.5 h-3.5 text-ink" aria-hidden="true" />
          {cert.date}
        </span>
        {cert.link && (
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-lilac transition-colors whitespace-nowrap shrink-0"
          >
            <span>Verify</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <div>
        <h4 className="font-hand text-[1.7rem] font-bold text-ink leading-[1.1] mb-1.5">
          {cert.name}
        </h4>
        <p className="text-xs font-medium text-ink/75">{cert.issuer}</p>
      </div>
    </motion.div>
  );
};

const SkillPadCard: React.FC<{ category: SkillCategory; index: number }> = ({
  category,
  index,
}) => {
  const accentColors = ['#FEF3A8', '#EAE0FF', '#D8F3DC', '#FFE0D6'];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, rotate: index % 2 === 0 ? -0.6 : 0.6 }}
      className="relative sketch-box bg-sheet shadow-ink p-6 flex flex-col h-full"
    >
      <WashiTape
        variant={TAPE_VARIANTS[index % TAPE_VARIANTS.length]}
        className="absolute -top-3 left-6 -rotate-2 h-5 w-16"
      />
      <div className="flex items-center gap-3 mb-4 pt-1">
        <span
          className="w-10 h-10 rounded-md border-2 border-ink flex items-center justify-center text-ink shrink-0 shadow-ink-sm"
          style={{ backgroundColor: accentColors[index % accentColors.length] }}
        >
          {getSkillIcon(category.icon)}
        </span>
        <h3 className="font-hand text-3xl font-bold text-ink leading-none">{category.title}</h3>
      </div>

      <ul className="space-y-1.5 mt-auto pt-3 border-t-2 border-dashed border-ink/15">
        {category.skills.map((skill) => (
          <li
            key={skill}
            className="text-sm text-ink/90 py-1 border-b border-lilac/10 last:border-b-0 flex items-center gap-2"
          >
            <span aria-hidden="true" className="text-lilac font-hand text-lg leading-none">
              ~
            </span>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const ProjectSketchCard: React.FC<{
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}> = ({ project, index, onSelect }) => {
  const noteColor = STICKY_COLORS[index % STICKY_COLORS.length];
  const tilt = index === 0 ? -1 : index === 1 ? 1.1 : -0.7;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -6, rotate: 0, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="relative group"
    >
      <WashiTape
        variant={TAPE_VARIANTS[index % TAPE_VARIANTS.length]}
        className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1 z-10"
      />

      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        className="h-full sketch-box bg-sheet shadow-ink group-hover:shadow-ink-lg transition-shadow p-6 pt-8 flex flex-col cursor-pointer"
      >
        <div
          className="h-3 w-full border border-ink/20 rounded-[2px] mb-5"
          style={{ backgroundColor: noteColor }}
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-hand text-3xl font-bold text-ink leading-tight group-hover:text-lilac transition-colors">
            {project.title}
          </h3>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} on GitHub`}
              className="text-pencil hover:text-ink transition-colors p-1 shrink-0"
            >
              <i className="fa-brands fa-github text-xl" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-sm text-pencil leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        <div className="pt-4 border-t-2 border-dashed border-ink/15 flex items-end justify-between gap-3 mt-auto">
          <p className="font-mono text-xs text-ink/75">{project.tech.join(' · ')}</p>
          <span className="text-xs font-semibold text-lilac whitespace-nowrap shrink-0 inline-flex items-center gap-1">
            Open note
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  const [skillFilter, setSkillFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Auto-calculated tenure from EXPERIENCES (years, months, and internship duration)
  const {
    experienceString,
    internshipString,
    compactTenure,
    nonInternTenure,
    internshipTenure,
  } = useMemo(() => {
    const formatCompact = (totalMonths: number) => {
      if (totalMonths <= 0) return '0m';
      const yrs = Math.floor(totalMonths / 12);
      const mths = totalMonths % 12;
      return [yrs > 0 ? `${yrs}y` : '', mths > 0 ? `${mths}m` : ''].filter(Boolean).join(' ');
    };

    if (!EXPERIENCES || EXPERIENCES.length === 0) {
      return {
        experienceString: '3 years',
        internshipString: '',
        compactTenure: '3y',
        nonInternTenure: '3y',
        internshipTenure: '0m',
        internshipMonths: 0,
      };
    }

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

    const addMonthRange = (target: Set<string>, start: Date, end: Date) => {
      if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) return;
      const cursor = new Date(start.getFullYear(), start.getMonth(), 1);
      const last = new Date(end.getFullYear(), end.getMonth(), 1);
      while (cursor <= last) {
        target.add(`${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}`);
        cursor.setMonth(cursor.getMonth() + 1);
      }
    };

    const allWorkedMonths = new Set<string>();
    const internMonthSet = new Set<string>();

    EXPERIENCES.forEach((exp) => {
      if (exp.roleHistory && exp.roleHistory.length > 0) {
        exp.roleHistory.forEach((role) => {
          const rp = role.period.split(/\s*[\u2013\u2014-]\s*/);
          const rStart = parseDate(rp[0]?.trim() || '');
          const rEnd = parseDate(rp[1]?.trim() || 'Present');
          addMonthRange(allWorkedMonths, rStart, rEnd);
          if (role.role.toLowerCase().includes('intern')) {
            addMonthRange(internMonthSet, rStart, rEnd);
          }
        });
      } else {
        const parts = exp.period.split(/\s*[\u2013\u2014-]\s*/);
        addMonthRange(
          allWorkedMonths,
          parseDate(parts[0]?.trim() || ''),
          parseDate(parts[1]?.trim() || 'Present')
        );
      }
    });

    const diffMonths = Math.max(1, allWorkedMonths.size);
    const internMonths = internMonthSet.size;
    const nonInternMonths = Math.max(0, diffMonths - internMonths);

    const yrs = Math.floor(diffMonths / 12);
    const mths = diffMonths % 12;

    let expStr = '';
    if (yrs > 0) expStr += `${yrs} year${yrs > 1 ? 's' : ''}`;
    if (mths > 0) {
      if (yrs > 0) expStr += ` and ${mths} month${mths > 1 ? 's' : ''}`;
      else expStr += `${mths} month${mths > 1 ? 's' : ''}`;
    }

    const internStr =
      internMonths > 0 ? ` (including an ${internMonths}-month internship)` : '';

    return {
      experienceString: expStr,
      internshipString: internStr,
      compactTenure: formatCompact(diffMonths),
      nonInternTenure: formatCompact(nonInternMonths),
      internshipTenure: formatCompact(internMonths),
      internshipMonths: internMonths,
    };
  }, []);

  const visibleSkillCategories =
    skillFilter === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.title === skillFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('easha.ferns@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <main id="top" className="relative overflow-x-clip">
      <HeroBoard
        compactTenure={compactTenure}
        nonInternTenure={nonInternTenure}
        internshipTenure={internshipTenure}
      />

      <PaperMarquee items={SKILL_CATEGORIES.map((category) => category.title)} />

      {/* 01. Introduction */}
      <section id="about" className="py-20 px-6 max-w-4xl mx-auto scroll-mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -0.8 }}
          whileInView={{ opacity: 1, y: 0, rotate: -0.8 }}
          viewport={{ once: true, amount: 0.25 }}
          whileHover={{ rotate: 0, y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className="relative isolate sticky-curl bg-sticky-sage border-2 border-ink rounded-[2px] shadow-note hover:shadow-note-lift p-7 sm:p-10 md:p-12 pt-11 sm:pt-12 transition-shadow"
        >
          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
            <PushPin color="blue" />
          </div>
          <DoodleBookmark className="absolute -top-6 right-5 sm:-top-7 sm:right-8 w-7 h-12 sm:w-8 sm:h-14 rotate-6" />

          <p className="font-mono text-xs text-lilac mb-3">01. Introduction</p>
          <h2
            className="font-hand text-4xl sm:text-5xl md:text-[3.5rem] font-bold text-ink leading-[1.05] mb-6"
            style={{ textWrap: 'balance' }}
          >
            A little about me :)
          </h2>

          <div className="space-y-5 text-base sm:text-lg text-ink/90 leading-relaxed max-w-2xl">
            <p>
              I&apos;m a <strong className="text-ink font-semibold">Software Engineer</strong> with{' '}
              <HighlighterMark color="#EAE0FF" delay={0.15}>
                <span className="font-semibold text-ink tabular-nums">
                  {experienceString}
                </span>
              </HighlighterMark>{' '}
              of engineering experience{internshipString}, primarily building scalable backend
              systems with Python, alongside hands-on experience with Node.js. Over the past couple
              of years, I&apos;ve also been deep in the world of AI, designing LLM-powered workflows
              and building intelligent systems that turn complex processes into smarter, more
              intuitive experiences.
            </p>
            <p>
              Currently at <strong className="text-ink font-semibold">Sia</strong>, I&apos;m
              building production-grade AI-powered systems and finding ways to make everyday work
              faster, smarter, and a little less repetitive. Think fewer manual steps, more
              intelligent workflows.
            </p>
            <p>
              Somewhere between distributed systems and large language models, I&apos;ve developed a
              rather curious habit: going to bed with an engineering problem and waking up with a
              solution. The fun part? Turning that little lightbulb moment into working code.
            </p>
            <p>
              I suppose I just really enjoy figuring out how things work, and then finding ways to
              make them work better.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 02. Academic Foundation & Certifications */}
      <section id="education" className="py-20 px-6 max-w-6xl mx-auto scroll-mt-20">
        <div className="mb-12 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-lilac mb-2">02. Study &amp; Badges</p>
            <h2 className="font-hand text-5xl sm:text-6xl font-bold text-ink inline-block">
              Education &amp; Certifications
              <HandUnderline color="#7E57C2" className="mt-1" />
            </h2>
          </div>
          <DoodleSparkles className="w-11 h-10 sm:w-16 sm:h-14 shrink-0 mt-3 sm:mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col">
            <h3 className="font-hand text-3xl font-bold text-ink mb-6 flex items-center gap-3">
              Formal Education
              <span className="h-[2px] flex-1 border-b-2 border-dashed border-ink/20" />
            </h3>
            <div className="flex flex-col gap-6 flex-grow">
              {EDUCATION.map((edu, i) => (
                <EducationCard key={edu.degree} edu={edu} index={i} />
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="font-hand text-3xl font-bold text-ink mb-6 flex items-center gap-3">
              Pinned Certifications
              <span className="h-[2px] flex-1 border-b-2 border-dashed border-ink/20" />
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-grow">
              {CERTIFICATIONS.map((cert, i) => (
                <CertificationStickyNote key={cert.name} cert={cert} index={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03. Toolkit / Graph-Paper Skill Pads */}
      <section
        id="skills"
        className="py-20 px-6 notebook-grid border-y-2 border-ink scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs text-lilac mb-2">03. Toolkit</p>
              <h2 className="font-hand text-5xl sm:text-6xl font-bold text-ink inline-flex items-center gap-3">
                <span>
                  Technical Arsenal
                  <HandUnderline color="#DC2626" className="mt-1" />
                </span>
                <DoodleLoop className="w-14 h-7 sm:w-20 sm:h-9 -mt-1 sm:-mt-2 shrink-0" />
              </h2>
            </div>

            {/* Interactive Folder Tabs Filter — driven dynamically by SKILL_CATEGORIES */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter skill categories"
            >
              {['All', ...SKILL_CATEGORIES.map((c) => c.title)].map((tab) => {
                const active = skillFilter === tab;
                const label = tab === 'All' ? 'All Notes' : tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-semibold border-2 border-ink rounded-t-md rounded-b-[2px] transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-sticky-sage text-ink shadow-ink-sm -translate-y-0.5'
                        : 'bg-sheet text-pencil hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className={`grid gap-7 ${
              visibleSkillCategories.length === 1
                ? 'grid-cols-1 max-w-md'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visibleSkillCategories.map((cat, i) => (
                <SkillPadCard key={cat.title} category={cat} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 04. Career Track / Lined Notebook Journal */}
      <section id="experience" className="py-20 px-6 max-w-5xl mx-auto scroll-mt-20">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-lilac mb-2">04. Career Track</p>
            <h2 className="font-hand text-5xl sm:text-6xl font-bold text-ink inline-block">
              Professional Journey
              <HandUnderline color="#7E57C2" className="mt-1" />
            </h2>
            <p className="text-sm sm:text-base text-pencil mt-4 max-w-xl">
              Every chapter pinned to the timeline. Use the sticky tabs on Credence Analytics to
              flip through my progression from Intern to Assistant Consultant.
            </p>
          </div>
          <DoodleSparkles className="w-10 h-9 sm:w-14 sm:h-12 shrink-0 mt-3 sm:mt-4" color="#D97706" />
        </div>

        <CareerNotebook experiences={EXPERIENCES} />
      </section>

      {/* 05. Projects / Taped Sketch Cards */}
      <section
        id="projects"
        className="py-20 px-6 border-t-2 border-dashed border-ink/20 max-w-6xl mx-auto scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div className="flex items-start gap-3">
            <div>
              <p className="font-mono text-xs text-lilac mb-2">05. Showcase</p>
              <h2 className="font-hand text-5xl sm:text-6xl font-bold text-ink inline-block">
                Project Sketchbook
                <HandUnderline color="#D97706" className="mt-1" />
              </h2>
            </div>
            <DoodleLightbulb className="w-10 h-12 sm:w-14 sm:h-16 shrink-0 mt-1 rotate-6" />
          </div>
          <a
            href="https://github.com/eashafernandes"
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-btn bg-sheet px-5 py-2.5 text-sm font-semibold text-ink inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <i className="fa-brands fa-github text-base" aria-hidden="true" />
            <span>Explore GitHub</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
          {PROJECTS.map((project, i) => (
            <ProjectSketchCard
              key={project.title}
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </section>

      {/* Contact Air-Mail Postcard */}
      <section id="contact" className="relative py-20 px-6 max-w-4xl mx-auto scroll-mt-20">
        <DoodlePaperPlane className="block absolute top-3 right-3 sm:top-4 sm:right-2 w-20 h-12 sm:w-32 sm:h-20 -rotate-6 z-10" />
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -0.6 }}
          whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
          viewport={{ once: true, amount: 0.25 }}
          whileHover={{ rotate: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="relative airmail-border p-3 sketch-box shadow-ink-lg"
        >
          <div className="relative bg-sheet p-8 sm:p-12 md:p-14">
            {/* Decorative postage stamp */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center justify-center absolute top-8 right-8 w-20 h-24 border-2 border-dashed border-ink/50 bg-sticky-lavender rotate-3 text-center p-2"
            >
              <span className="font-hand text-xl font-bold text-ink leading-none">Say</span>
              <span className="font-hand text-2xl font-bold text-vermilion leading-none">Hi!</span>
              <span className="font-mono text-[10px] text-ink/70 mt-1.5">MUM · IN</span>
            </div>

            <p className="font-mono text-xs text-lilac mb-2">Postcard · Let&apos;s build together</p>
            <h2
              className="font-hand text-5xl sm:text-7xl font-bold text-ink leading-none mb-5 max-w-lg"
              style={{ textWrap: 'balance' }}
            >
              Drop me a note.
            </h2>
            <p className="text-base text-pencil leading-relaxed max-w-lg mb-8">
              Open to conversations about backend architecture, production GenAI systems, or
              collaborative engineering projects.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href="mailto:easha.ferns@gmail.com"
                className="sketch-btn bg-lilac text-sheet px-5 py-3 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" />
                <span>Send email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="sketch-btn bg-sticky-sage text-ink px-5 py-3 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href="https://linkedin.com/in/easha-fernandes"
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-btn bg-sheet text-ink px-4 py-3 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <i className="fa-brands fa-linkedin-in text-base text-lilac" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/eashafernandes"
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-btn bg-sheet text-ink px-4 py-3 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <i className="fa-brands fa-github text-base" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            <p className="font-mono text-sm text-ink/75 pt-4 border-t border-dashed border-ink/20">
              easha.ferns@gmail.com
            </p>
          </div>
        </motion.div>
      </section>

      <footer className="py-10 px-6 text-center border-t-2 border-dashed border-ink/15">
        <p className="font-hand text-2xl text-ink mb-1 inline-flex items-center justify-center gap-2">
          <span>Thanks for flipping through my notebook.</span>
          <DoodleHeart className="w-6 h-6 inline-block" />
        </p>
        <p className="text-xs text-pencil font-mono">
          © {new Date().getFullYear()} Easha Fernandes · Backend &amp; GenAI Engineer
        </p>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
};

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="min-h-screen text-ink selection:bg-sticky-lavender selection:text-ink">
          <ScrollProgressLine />
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
      </Router>
    </MotionConfig>
  );
};

export default App;
