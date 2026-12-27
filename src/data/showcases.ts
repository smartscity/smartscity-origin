import type { Dictionary } from '../i18n';
export const showcases = (t: Dictionary['cases']) => [
  { id: 7, title: t.case7, description: t.case7desc, art: 'SKILL GRAPH' },
  { id: 8, title: t.case8, description: t.case8desc, art: 'PLAN FIRST' },
  { id: 6, title: t.case6, description: t.case6desc, art: 'AGENT NETWORK' },
  { id: 4, title: t.case4, description: t.case4desc, art: 'PRODUCT → CONTENT' },
  { id: 5, title: t.case5, description: t.case5desc, art: 'SMARTSCITY' },
  { id: 1, title: t.case1, description: t.case1desc, art: 'REPORT → ACTION' },
  { id: 2, title: t.case2, description: t.case2desc, art: '01 → 03' },
  { id: 3, title: t.case3, description: t.case3desc, art: 'AGENT TEAM' },
];
