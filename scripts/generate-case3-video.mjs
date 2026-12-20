import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { chromium } from '@playwright/test';

const ffmpeg = process.env.SHOWCASE_FFMPEG;
if (!ffmpeg)
  throw new Error('Set SHOWCASE_FFMPEG to a local ffmpeg executable.');
const work = '/tmp/case3-work';
const out = new URL('../public/videos/case3/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const asset = (name) =>
  `data:image/jpeg;base64,${readFileSync(new URL(`../public/images/showcase/case3/${name}.jpg`, import.meta.url)).toString('base64')}`;
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const stamp = (s) => new Date(s * 1000).toISOString().slice(11, 23);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({
    viewport: { width: 720, height: 1280 },
    deviceScaleFactor: 1,
  });
  const manifest = {};
  for (const lang of ['zh-CN', 'en']) {
    const d = JSON.parse(
      readFileSync(new URL(`../src/i18n/${lang}.json`, import.meta.url)),
    ).case3;
    const cues = [];
    let offset = 0;
    for (const [i, scene] of d.scenes.entries()) {
      const stem = `${work}/${lang}-${i}`;
      const info = spawnSync(ffmpeg, ['-hide_banner', '-i', `${stem}.mp3`], {
        encoding: 'utf8',
      }).stderr;
      const m = info.match(/Duration: (\d+):(\d+):([\d.]+)/);
      if (!m) throw new Error(info);
      const duration =
        Math.ceil(
          (Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + 0.35) * 25,
        ) / 25;
      const portrait = scene.kind.startsWith('portrait');
      const real = ['team', 'review'].includes(scene.kind);
      const visual = portrait
        ? `<img class="portrait" src="${asset(scene.kind)}" alt=""><div class="shade"></div>`
        : real
          ? `<div class="screen ${scene.kind}"><img src="${asset(scene.kind)}" alt=""></div><div class="chips">${scene.items.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`
          : `<div class="workspace"><div class="bar"><b>smartscity</b><span>Agent Team</span></div><p class="project">${esc(scene.label)}</p>${scene.items.map((x, j) => `<div class="row"><i>${String(j + 1).padStart(2, '0')}</i><p>${esc(x)}</p></div>`).join('')}<div class="composer">${lang === 'en' ? 'Your idea. A clear next step.' : '说出你的想法，明确下一步。'}<span>＋</span></div></div>`;
      await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
        *{box-sizing:border-box}body{margin:0;background:#102b24;color:#f6faf6;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC',sans-serif;width:720px;height:1280px;overflow:hidden}.portrait{position:absolute;inset:0;width:720px;height:1280px;object-fit:cover;object-position:50% 32%}.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,26,22,.25),transparent 30%,rgba(9,26,22,.08) 45%,#102b24 80%)}.brand{position:absolute;top:55px;left:50px;right:50px;display:flex;justify-content:space-between;font-size:18px;letter-spacing:2px}.brand b{font-weight:600}.heading{position:absolute;left:50px;right:50px;top:${portrait ? '695' : '140'}px}.label{font-size:17px;letter-spacing:2px;color:#c7e9d4;margin:0 0 20px}h1{font-size:${lang === 'en' ? '53' : '58'}px;letter-spacing:-2px;line-height:1.15;margin:0;font-weight:650}.workspace{position:absolute;top:355px;left:45px;width:630px;border:1px solid #456356;border-radius:25px;background:#f4f7f0;color:#233e32;padding:28px}.bar{display:flex;justify-content:space-between;font-size:19px;border-bottom:1px solid #d6e0d2;padding-bottom:24px}.bar span{font-size:16px}.project{font-size:16px;color:#526b58;margin:25px 0}.row{display:flex;align-items:center;gap:20px;min-height:108px;border-bottom:1px solid #d6e0d2}.row i{font-style:normal;font-size:15px;color:#397a54}.row p{font-size:25px;line-height:1.45;margin:15px 0}.composer{display:flex;justify-content:space-between;margin-top:26px;padding:22px;background:#e5eddf;border-radius:18px;color:#3e5b48;font-size:19px}.screen{position:absolute;top:340px;left:40px;width:640px;height:515px;border-radius:20px;overflow:hidden;border:1px solid #436555;background:#17271f}.screen img{width:100%;height:100%;object-fit:contain}.screen.review{top:325px;height:570px}.chips{position:absolute;top:910px;left:45px;right:45px;display:flex;justify-content:center;gap:9px}.chips span{border:1px solid #647c6b;border-radius:30px;padding:10px 15px;font-size:18px}.caption{position:absolute;left:50px;right:50px;bottom:109px;font-size:${lang === 'en' ? '26' : '29'}px;line-height:1.6;margin:0;color:#f2f7ef}.source{position:absolute;left:50px;bottom:55px;font-size:13px;color:#b9d1bf;letter-spacing:.7px}.progress{position:absolute;bottom:0;left:0;height:7px;width:${((i + 1) / d.scenes.length) * 100}%;background:#c1e8a5}
      </style><body>${visual}<div class="brand"><b>SMARTSCITY</b><span>AGENT TEAM</span></div><div class="heading"><p class="label">${esc(scene.label)}</p><h1>${esc(scene.title)}</h1></div><p class="caption">${esc(scene.narration)}</p><div class="source">${esc(portrait ? d.scenePhoto : real ? d.sceneReal : d.sceneDemo)}</div><div class="progress"></div></body></html>`);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `${stem}.png` });
      if (i === 0)
        await page.screenshot({
          path: `${out}${lang}-poster.jpg`,
          type: 'jpeg',
          quality: 88,
        });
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
        `${stem}.mp3`,
        '-vf',
        "zoompan=z='min(zoom+0.000025,1.012)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=720x1280:fps=25,format=yuv420p",
        '-af',
        'loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=0.35',
        '-t',
        String(duration),
        '-c:v',
        'libx264',
        '-preset',
        'veryfast',
        '-crf',
        '22',
        '-c:a',
        'aac',
        '-b:a',
        '160k',
        '-ar',
        '48000',
        '-movflags',
        '+faststart',
        `${stem}.mp4`,
      ]);
      cues.push({
        start: offset,
        end: offset + duration,
        text: scene.narration,
        title: scene.title,
        visual: scene.kind,
      });
      offset += duration;
      console.log(`${lang} scene ${i + 1}: ${duration.toFixed(2)}s`);
    }
    writeFileSync(
      `${work}/${lang}.txt`,
      cues.map((_, i) => `file '${work}/${lang}-${i}.mp4'`).join('\n'),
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
      `${work}/${lang}.txt`,
      '-c',
      'copy',
      '-movflags',
      '+faststart',
      `${out}${lang}.mp4`,
    ]);
    writeFileSync(
      `${out}${lang}.vtt`,
      'WEBVTT\n\n' +
        cues
          .map(
            (c, i) =>
              `${i + 1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`,
          )
          .join('\n'),
    );
    manifest[lang] = {
      duration: offset,
      voice: lang === 'en' ? 'en-US-JennyNeural' : 'zh-TW-HsiaoChenNeural',
      synthetic: true,
      cues,
    };
  }
  writeFileSync(
    `${out}manifest.json`,
    JSON.stringify(manifest, null, 2) + '\n',
  );
} finally {
  await browser.close();
}
