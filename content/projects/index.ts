import type { CaseStudy } from '../types';
import { daves } from './daves';
import { kestrel } from './kestrel';
import { orbitfi } from './orbitfi';
import { passage } from './passage';
import { rivo } from './rivo';
import { synqop } from './synqop';
import { vanta } from './vanta';

/**
 * Order matters: it sets the project numbers (01, 02…) and the
 * "Next project" chain, which loops from the last project back to the first.
 * To add a case study, create a file next to these and add it here.
 */
export const caseStudies: CaseStudy[] = [rivo, passage, vanta, synqop, orbitfi, kestrel];

/** Pages shared by link only (see `CaseStudy.unlisted`). They get a URL but no number or place in the lists. */
export const unlistedCaseStudies: CaseStudy[] = [daves];

/** Every page that gets built, listed or not. */
export const allCaseStudies: CaseStudy[] = [...caseStudies, ...unlistedCaseStudies];

export const getCaseStudy = (slug: string) => allCaseStudies.find((p) => p.slug === slug);

/** "01", "02"… from the project's position in the list. */
export const caseStudyNumber = (project: CaseStudy) =>
  String(caseStudies.indexOf(project) + 1).padStart(2, '0');

export const nextCaseStudy = (project: CaseStudy): CaseStudy => {
  const index = caseStudies.indexOf(project);
  // An unlisted page has no place in the chain, so it leads to the first case study.
  if (index === -1) return caseStudies[0] ?? project;
  return caseStudies[(index + 1) % caseStudies.length] ?? project;
};

export const featuredCaseStudies = caseStudies.filter((p) => p.featured);
