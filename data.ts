import { load } from 'js-yaml';
import experiencesYaml from './data/experiences.yaml?raw';
import projectsYaml from './data/projects.yaml?raw';
import skillsYaml from './data/skills.yaml?raw';
import certificationsYaml from './data/certifications.yaml?raw';
import educationYaml from './data/education.yaml?raw';
import { Experience, Project, SkillCategory, EducationItem, Certification } from './types.ts';

/**
 * Resolves asset paths safely for root deployment.
 */
const getAssetUrl = (path?: string) => {
  if (!path) return undefined;
  if (path.startsWith('http')) return path;

  const cleanPath = path.replace(/^(\.\/|\/)/, '');
  let baseUrl = '/';

  try {
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) {
      // @ts-ignore
      baseUrl = import.meta.env.BASE_URL;
    }
  } catch {
    baseUrl = '/';
  }

  const separator = baseUrl.endsWith('/') ? '' : '/';
  return `${baseUrl}${separator}${cleanPath}`;
};

const loadYaml = <T,>(raw: string): T => {
  const parsed = load(raw);
  return (parsed ?? []) as T;
};

export const EXPERIENCES: Experience[] = loadYaml<Experience[]>(experiencesYaml);

export const PROJECTS: Project[] = loadYaml<Project[]>(projectsYaml);

export const SKILL_CATEGORIES: SkillCategory[] = loadYaml<SkillCategory[]>(skillsYaml);

export const CERTIFICATIONS: Certification[] = loadYaml<Certification[]>(certificationsYaml).map(
  (cert) => ({
    ...cert,
    date: String(cert.date),
  })
);

export const EDUCATION: EducationItem[] = loadYaml<EducationItem[]>(educationYaml).map((edu) => ({
  ...edu,
  logo: getAssetUrl(edu.logo),
}));
