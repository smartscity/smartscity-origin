import skillGraph from '../assets/studio/skill-graph.html?raw';
import planFirst from '../assets/studio/plan-first.html?raw';
import chinese from '../i18n/workflow-controls.zh.json';
import type { Locale } from '../i18n';

export const visuals = ['case7', 'case8'] as const;
const translations = Object.entries(chinese).sort(
  ([a], [b]) => b.length - a.length,
);
function localize(text: string, lang: Locale) {
  if (lang === 'zh-CN') {
    for (const [source, target] of translations)
      text = text.replaceAll(source, () => target);
  }
  return text;
}
// Only checked-in static components enter the shadow tree. No request or visitor data.
export function getVisual(visual: (typeof visuals)[number], lang: Locale) {
  const source = visual === 'case7' ? skillGraph : planFirst;
  const style = source.split('<style>')[1].split('</style>')[0];
  const markup = source.split('</style>')[1].split('<script>')[0];
  const script = source.split('<script>')[1].split('</script>')[0];
  return {
    style,
    markup: localize(markup, lang),
    script: localize(script, lang),
  };
}
