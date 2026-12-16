// Line icons for categories and individual lessons. Static SVG markup only (no user content).
const CATEGORY_PATHS = {
  basics: '<path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.7-7 10-7 10z"/><path d="M12 9v5M9.5 11.5h5"/>',
  enrollment: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
  claims: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 13l2 2 4-4"/>',
  coverage: '<path d="M12 3l7 3v5.5c0 4.6-3 7.9-7 9.5-4-1.6-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  medicare: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M17 8v6M14 11h6"/>',
};

// One icon per lesson, keyed by lesson id. Lessons without an entry use their category icon.
const LESSON_PATHS = {};

function buildIcon(paths) {
  const wrap = document.createElement('span');
  wrap.className = 'cat-icon';
  wrap.setAttribute('aria-hidden', 'true');
  const svg = `<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  const template = document.createElement('template');
  template.innerHTML = svg;
  wrap.append(template.content);
  return wrap;
}

export function categoryIcon(cat) {
  return buildIcon(CATEGORY_PATHS[cat] ?? CATEGORY_PATHS.basics);
}

export function lessonIcon(lesson) {
  const paths = LESSON_PATHS[lesson?.id];
  return paths ? buildIcon(paths) : categoryIcon(lesson?.category);
}
