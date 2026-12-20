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
await writeFile('dist/_headers', headers);
console.log(
  `CSP: ${hashes.size} generated inline script hashes; no unsafe-inline scripts`,
);
