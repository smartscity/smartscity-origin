import { execFileSync, spawnSync } from 'node:child_process';
import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';
const ffmpeg = process.env.SHOWCASE_FFMPEG;
if (!ffmpeg)
  throw new Error('Set SHOWCASE_FFMPEG to a local ffmpeg executable.');
const work = '/tmp/showcase-video';
mkdirSync(work, { recursive: true });
const output = new URL('../public/videos/showcase/', import.meta.url);
mkdirSync(output, { recursive: true });
const scripts = {
  zh: {
    voice: 'Tingting',
    rate: '185',
    title: '印尼矿业：先看证据',
    scenes: [
      {
        title: ['就业机会，', '还是企业撤离？'],
        subtitle:
          '关于印尼矿业，有人谈就业，也有人说企业在撤离。面对两种声音，先别急着下结论。',
      },
      {
        title: ['同一年？', '同一个项目？'],
        subtitle:
          '第一，找完整发言。第二，核对企业、项目和时间。第三，分清直接岗位与间接就业。',
      },
      {
        title: ['先看证据，', '再下结论。'],
        subtitle:
          '评论只是线索，不能代表整个行业。证据不够，就保留疑问。这是一段核查方法演示，不是已完成的新闻调查。',
      },
    ],
  },
  en: {
    voice: 'Samantha',
    rate: '155',
    title: 'Indonesian mining: check the evidence',
    scenes: [
      {
        title: ['Jobs, or', 'an exodus?'],
        subtitle:
          'Two claims about Indonesian mining are circulating. Some discuss jobs. Others say companies are leaving. Do not rush to a conclusion.',
      },
      {
        title: ['Same year?', 'Same project?'],
        subtitle:
          'Find the full statement. Check the company, project and date. Separate direct jobs from indirect employment.',
      },
      {
        title: ['Evidence before', 'conclusions.'],
        subtitle:
          'A comment is a lead, not proof of an industry trend. Keep evidence gaps visible. This demonstrates a research method, not completed news reporting.',
      },
    ],
  },
};
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
function lines(text, zh) {
  if (zh) return text.match(/.{1,15}/gu) || [];
  const out = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > 31) {
      out.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) out.push(line);
  return out;
}
const records = {};
for (const [lang, data] of Object.entries(scripts)) {
  let offset = 0;
  const cues = [];
  for (let i = 0; i < data.scenes.length; i++) {
    const scene = data.scenes[i],
      stem = `${work}/${lang}-${i}`;
    execFileSync('/usr/bin/say', [
      '-v',
      data.voice,
      '-r',
      data.rate,
      '-o',
      `${stem}.aiff`,
      scene.subtitle,
    ]);
    const info = spawnSync(ffmpeg, ['-hide_banner', '-i', `${stem}.aiff`], {
      encoding: 'utf8',
    }).stderr;
    const match = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
    if (!match) throw new Error(info);
    const duration =
      Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3]) + 0.5;
    if (duration < 2) throw new Error('Narration is empty.');
    const subtitle = lines(scene.subtitle, lang === 'zh');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#748e88"/><stop offset="1" stop-color="#bdc5a9"/></linearGradient><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#153e32" stop-opacity=".2"/><stop offset="1" stop-color="#0b241b"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h720v1280H0z"/><circle cx="560" cy="260" r="93" fill="#e1dfb8"/><path d="M0 650 200 420 340 550 510 350 720 590V1280H0Z" fill="#547568"/><path d="m0 790 220-150 120 85 210-160 170 210v505H0Z" fill="#365c48"/><path d="m0 930 220-70 190 80 310-50v390H0Z" fill="#8a8963"/><path d="m0 1030 280-90 170 90 270-70M0 1140l290-80 190 80 240-50" fill="none" stroke="#5c6346" stroke-width="25"/><path fill="url(#shade)" d="M0 0h720v1280H0z"/><g font-family="Arial, PingFang SC, sans-serif" fill="#fff"><text x="78" y="180" font-size="18" letter-spacing="5">SMARTSCITY / RESEARCH</text><rect x="78" y="269" width="265" height="43" rx="21" fill="#153f32"/><text x="96" y="297" font-size="17">0${i + 1} / ${lang === 'zh' ? '核查方法演示' : 'RESEARCH DEMO'}</text>${scene.title.map((l, j) => `<text x="78" y="${400 + j * 85}" font-size="${lang === 'zh' ? 59 : 55}" font-weight="700">${esc(l)}</text>`).join('')}<rect x="80" y="536" width="80" height="6" fill="#e5d29d"/>${i === 1 ? '<g fill="none" stroke="#d5dfba" stroke-width="3"><rect x="80" y="590" width="150" height="60" rx="10"/><path d="M250 620h80M310 608l20 12-20 12"/><rect x="350" y="590" width="150" height="60" rx="10"/></g>' : ''}<rect x="52" y="650" width="530" height="${subtitle.length * 35 + 40}" rx="16" fill="#102f26" fill-opacity=".86"/>${subtitle.map((l, j) => `<text x="80" y="${690 + j * 35}" font-size="${lang === 'zh' ? 25 : 22}">${esc(l)}</text>`).join('')}<text x="78" y="1115" font-size="18" fill="#dae2c5">${lang === 'zh' ? '#印尼  #APEC  #信息核查' : '#Indonesia  #APEC  #FactCheck'}</text><text x="78" y="1157" font-size="15" fill="#dae2c5">${lang === 'zh' ? '示意画面 · 合成旁白 · 待核查选题' : 'ILLUSTRATION · SYNTHETIC NARRATION'}</text></g></svg>`;
    await sharp(Buffer.from(svg)).png().toFile(`${stem}.png`);
    execFileSync(ffmpeg, [
      '-y',
      '-hide_banner',
      '-loglevel',
      'error',
      '-loop',
      '1',
      '-i',
      `${stem}.png`,
      '-i',
      `${stem}.aiff`,
      '-vf',
      `zoompan=z='min(zoom+0.00010,1.04)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=720x1280:fps=25,format=yuv420p`,
      '-af',
      'apad=pad_dur=0.5',
      '-t',
      String(duration),
      '-c:v',
      'libx264',
      '-preset',
      'veryfast',
      '-crf',
      '24',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-ar',
      '44100',
      '-movflags',
      '+faststart',
      `${stem}.mp4`,
    ]);
    cues.push({ start: offset, end: offset + duration, text: scene.subtitle });
    offset += duration;
    if (i === 0)
      await sharp(Buffer.from(svg))
        .jpeg({ quality: 85 })
        .toFile(new URL(`${lang}-poster.jpg`, output).pathname);
  }
  const manifest = `${work}/${lang}-concat.txt`;
  writeFileSync(
    manifest,
    data.scenes.map((_, i) => `file '${work}/${lang}-${i}.mp4'`).join('\n'),
  );
  execFileSync(ffmpeg, [
    '-y',
    '-hide_banner',
    '-loglevel',
    'error',
    '-f',
    'concat',
    '-safe',
    '0',
    '-i',
    manifest,
    '-c',
    'copy',
    '-movflags',
    '+faststart',
    new URL(`${lang}.mp4`, output).pathname,
  ]);
  const stamp = (s) => new Date(s * 1000).toISOString().slice(11, 23);
  writeFileSync(
    new URL(`${lang}.vtt`, output),
    'WEBVTT\n\n' +
      cues
        .map(
          (c, i) =>
            `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`,
        )
        .join('\n'),
  );
  records[lang] = {
    title: data.title,
    voice: data.voice,
    duration: offset,
    cues,
  };
  console.log(`${lang}: ${offset.toFixed(2)}s, H.264 + AAC, 720x1280`);
}
writeFileSync(
  new URL('manifest.json', output),
  JSON.stringify(records, null, 2) + '\n',
);
