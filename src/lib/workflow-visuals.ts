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
// Canvas needs concrete colors. Refresh cached colors and sprites even when paused.
const canvasTheme = `
function readPalette(){
 const css=getComputedStyle(document.documentElement);
 const palette={};
 for(const key of ['text','muted','accent','mint','warm','line','bg','surface','surface2','ink']){
   const hex=css.getPropertyValue('--'+key).trim();
   palette[key]=hex.length===4?'#'+[...hex.slice(1)].map(c=>c+c).join(''):hex;
 }
 const rgb=hex=>hex.slice(1).match(/../g).map(pair=>parseInt(pair,16)).join(',');
 palette.accentRGB=rgb(palette.accent);
 palette.textRGB=rgb(palette.text);
 palette.mutedRGB=rgb(palette.muted);
 const vector=channels=>channels.split(',').map(channel=>Number(channel)/255);
 palette.particle=vector(palette.accentRGB);
 palette.highlight=vector(palette.textRGB);
 palette.warning=getComputedStyle(mount).getPropertyValue('--warning').trim();
 return palette;
}
let tone=readPalette();
new MutationObserver(()=>{
 tone=readPalette();
 repaintTheme();
}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
`;

// Only checked-in static components enter the shadow tree. No request or visitor data.
export function getVisual(visual: (typeof visuals)[number], lang: Locale) {
  const source = visual === 'case7' ? skillGraph : planFirst;
  const style = source.split('<style>')[1].split('</style>')[0];
  const markup = source.split('</style>')[1].split('<script>')[0];
  const script = source.split('<script>')[1].split('</script>')[0];
  return {
    style,
    markup: localize(markup, lang),
    script: localize(script, lang).replace(
      '/* canvas-theme */',
      () => canvasTheme,
    ),
  };
}
