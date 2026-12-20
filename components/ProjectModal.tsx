import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import { Project } from '../types.ts';
import { WashiTape } from './ScribblePrimitives.tsx';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12, rotate: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl sketch-box notebook-ruled shadow-ink-lg p-7 sm:p-9"
          >
            <WashiTape variant="yellow" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project note"
              className="absolute top-4 right-4 p-2 rounded-md text-pencil hover:text-ink hover:bg-ink/5 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-mono text-xs text-lilac mb-2">Project Sketch Note</p>
            <h3
              id="project-modal-title"
              className="font-hand text-4xl font-bold text-ink leading-tight mb-4 pr-8"
            >
              {project.title}
            </h3>

            <p className="text-base text-ink/90 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="pt-4 border-t-2 border-dashed border-ink/15 mb-7">
              <p className="text-xs text-pencil mb-1.5">Tools &amp; Stack</p>
              <p className="font-mono text-sm text-ink">{project.tech.join(' · ')}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-btn bg-ink text-sheet px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <i className="fa-brands fa-github text-base" aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sketch-btn bg-sticky-sage text-ink px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-pencil hover:text-ink transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
