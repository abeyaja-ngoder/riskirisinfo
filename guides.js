// Topic categories used for filters, badges, and sections.
// Articles live in category modules (generated from content/*.md); this file combines them.
// Each guide: { id, title, summary, category, minutes, updated, sections: [{ heading, blocks, paragraphs }], faq: [{ q, a }] }

import { BASICS_GUIDES } from './guides-basics.js';
import { ENROLLMENT_GUIDES } from './guides-enrollment.js';
import { CLAIMS_GUIDES } from './guides-claims.js';
import { COVERAGE_GUIDES } from './guides-coverage.js';
import { MEDICARE_GUIDES } from './guides-medicare.js';

export const CATEGORIES = ["basics", "enrollment", "claims", "coverage", "medicare"];

export const LESSONS = [
  ...BASICS_GUIDES,
  ...ENROLLMENT_GUIDES,
  ...CLAIMS_GUIDES,
  ...COVERAGE_GUIDES,
  ...MEDICARE_GUIDES,
];
