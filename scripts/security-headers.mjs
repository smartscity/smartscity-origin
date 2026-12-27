import { Buffer } from 'node:buffer';
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
const hashes = new Set();
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      for (const match of html.matchAll(
        /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
      )) {
        if (!/\bsrc\s*=/.test(match[1]) && match[2])
          hashes.add(
            "'sha256-" +
              createHash('sha256').update(match[2]).digest('base64') +
              "'",
          );
      }
    }
  }
}
await walk('dist');
const template = await readFile('public/_headers', 'utf8');
const policy =
  "script-src 'self' https://static.cloudflareinsights.com " +
  [...hashes].sort().join(' ') +
  '; ';
const headers = template.replace(
  'Content-Security-Policy: ',
  'Content-Security-Policy: ' + policy,
);
if (headers.split('\n').some((line) => Buffer.byteLength(line, 'utf8') > 2000))
  throw new Error(
    'Generated CSP exceeds hosting header line limit; reduce inline scripts before release',
  );
// Keep the market endpoints scoped to the two Agent Network documents.
// The standalone console loads its executable code from a same-origin file.
const marketConnect =
  "connect-src 'self' https://api.kraken.com wss://ws.kraken.com";
// SiteLayout supplies theme selection and organization metadata. Allow
// only the inline hashes already present on these two pages.
const shellHashes = new Set();
for (const locale of ['en', 'zh-CN']) {
  const page = await readFile(
    join('dist', locale, 'showcase/case6/index.html'),
    'utf8',
  );
  for (const [, attrs, code] of page.matchAll(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
  )) {
    if (!/\bsrc\s*=/.test(attrs) && code)
      shellHashes.add(
        "'sha256-" + createHash('sha256').update(code).digest('base64') + "'",
      );
  }
}
const marketPolicy =
  "script-src 'self' " +
  [...shellHashes].sort().join(' ') +
  '; ' +
  template
    .split('Content-Security-Policy: ')[1]
    .split('\n')[0]
    .replace(/connect-src [^;]+/, marketConnect);
if (Buffer.byteLength('  Content-Security-Policy: ' + marketPolicy) > 2000)
  throw Error('Showcase CSP exceeds header limit');
const overrides = [];
for (const locale of ['en', 'zh-CN']) {
  const route = '/' + locale + '/showcase/case6/';
  const page = join('dist', route, 'index.html');
  const source = await readFile(page, 'utf8');
  const html = source.replace(
    "connect-src 'self' https://cloudflareinsights.com;",
    marketConnect + ';',
  );
  if (!html.includes(marketConnect + ';') || !html.includes('terminal.js'))
    throw new Error('Unexpected console CSP or inline script: ' + route);
  await writeFile(page, html);
  overrides.push(
    route +
      '\n  ! Content-Security-Policy\n  Content-Security-Policy: ' +
      marketPolicy,
  );
}
await writeFile(
  'dist/_headers',
  headers.trimEnd() + '\n' + overrides.join('\n') + '\n',
);
console.log(
  `CSP: ${hashes.size} generated inline script hashes; no unsafe-inline scripts`,
);
