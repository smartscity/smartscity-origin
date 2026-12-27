// The only input is the checked-in public console. Never interpolate URL or visitor data.
import source from '../assets/agent-network.html?raw';
import english from '../i18n/agentNetwork.en.json';
import type { Locale } from '../i18n';

const style = source.split('<style>')[1].split('</style>')[0];
const markup = source.split('<body>')[1].split('<script>')[0];
const [charts, app] = Array.from(
  source.matchAll(/<script>([\s\S]*?)<\/script>/g),
  (match) => match[1],
);
const strings = Object.entries(english).sort(([a], [b]) => b.length - a.length);
function translate(value: string) {
  for (const [cn, en] of strings) value = value.replaceAll(cn, () => en);
  if (/[\u4e00-\u9fff]/.test(value))
    throw new Error('Missing translation in Agent Network');
  return value;
}
export function getConsole(lang: Locale) {
  return {
    style,
    markup: lang === 'en' ? translate(markup) : markup,
    script: [charts, lang === 'en' ? translate(app) : app].join('\n;\n'),
  };
}
