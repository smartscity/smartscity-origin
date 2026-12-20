import { dictionaries, type Dictionary, type Locale } from '../i18n';
import { agentTeamProject } from './projects';

type Copy = Dictionary['showcase'];
export type EmployeeId = keyof Copy['employees']['roles'];
export type SkillId = keyof Copy['skills']['names'];
export type SellerNote = keyof Copy['notes'];
export interface DigitalEmployee {
  id: EmployeeId;
  name: string;
  title: string;
  description: string;
  capabilityIds: readonly string[];
  skillIds: readonly SkillId[];
  avatar: 'core';
  status: 'illustrative';
  version: string;
}
export interface SkillCard {
  id: SkillId;
  capabilityId: string;
  version: string;
  tokenImpact: number;
  evidence: 'illustrative';
}
export interface Metric {
  value: number;
  approximate: boolean;
  unit?: 'days';
  currency?: 'USD';
}
export interface CaseStudy {
  id: string;
  duration: Metric;
  aiExecutionCost: Metric;
  evidence: 'owner-provided';
  acceptance: 'pending-independent-acceptance';
  reviewedOn: string;
}
export interface ShowcaseSection {
  id: SellerNote;
  chapter: number;
}
const employee = (
  id: EmployeeId,
  skills: SkillId[],
  capabilities: string[],
): DigitalEmployee => ({
  id,
  name: dictionaries.en.showcase.employees.roles[id].name,
  title: dictionaries.en.showcase.employees.roles[id].title,
  description: dictionaries.en.showcase.employees.roles[id].description,
  capabilityIds: capabilities,
  skillIds: skills,
  avatar: 'core',
  status: 'illustrative',
  version: '1.0',
});
export const employees = [
  employee('cso', ['strategic-planning'], ['strategy']),
  employee('cpo', ['prd-writing'], ['requirements']),
  employee(
    'architect',
    ['system-design', 'architecture-review', 'distributed-systems'],
    ['architecture'],
  ),
  employee(
    'cqo',
    ['maven-verification', 'financial-correctness'],
    ['verification'],
  ),
  employee(
    'engineer',
    ['java-engineering', 'sre', 'incident-investigation'],
    ['engineering'],
  ),
];
export const skillIds: SkillId[] = [
  'architecture-review',
  'prd-writing',
  'java-engineering',
  'maven-verification',
  'financial-correctness',
  'incident-investigation',
  'token-efficiency',
  'system-design',
  'sre',
  'distributed-systems',
];
export const featuredSkill: SkillCard = {
  id: 'system-design',
  capabilityId: 'architecture',
  version: '1.3',
  tokenImpact: 2.8,
  evidence: 'illustrative',
};
export const caseStudy: CaseStudy = agentTeamProject.caseStudy;
export const moatEvidence = agentTeamProject.moat;
export const sections: ShowcaseSection[] = [
  { id: 'hero', chapter: 0 },
  { id: 'employees', chapter: 1 },
  { id: 'skills', chapter: 2 },
  { id: 'teamwork', chapter: 3 },
  { id: 'efficiency', chapter: 4 },
  { id: 'case', chapter: 5 },
  { id: 'architecture', chapter: 6 },
  { id: 'result', chapter: 7 },
  { id: 'moat', chapter: 8 },
  { id: 'start', chapter: 9 },
];
export const workflow: EmployeeId[] = [
  'cso',
  'cpo',
  'architect',
  'engineer',
  'cqo',
];
export const timelineDays = [0, 1, 2];
export const employeeVersions = ['1.0', '1.1', '1.2'];
export const architectureNodes = ['a', 'b', 'c'];
export function formatMetric(metric: Metric, lang: Locale) {
  const value = new Intl.NumberFormat(
    lang,
    metric.currency
      ? {
          style: 'currency',
          currency: metric.currency,
          currencyDisplay: 'narrowSymbol',
          maximumFractionDigits: 0,
        }
      : {},
  ).format(metric.value);
  return `${metric.approximate ? '≈ ' : ''}${value}`;
}

/** Localized DTO projection; replacing the static source does not change the scenes. */
export function digitalEmployees(lang: Locale): DigitalEmployee[] {
  return employees.map((employee) => ({
    ...employee,
    ...dictionaries[lang].showcase.employees.roles[employee.id],
  }));
}

export type SkillCategory = 'general' | 'organization' | 'specialist';
export interface SkillBranch {
  category: SkillCategory;
  skillIds: readonly SkillId[];
}
export function employeeSkillBranches(
  employee: DigitalEmployee,
): SkillBranch[] {
  return [
    { category: 'general', skillIds: ['token-efficiency'] },
    {
      category: 'organization',
      skillIds: ['explicit-handoff', 'evidence-led-delivery'],
    },
    { category: 'specialist', skillIds: employee.skillIds },
  ];
}
