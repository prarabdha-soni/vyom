#!/usr/bin/env node
/**
 * Fails when placeholder text would ship. Scans src/ and the built pages in
 * .next/ (run after `next build`; without a build it scans src/ only and says so).
 *
 * Flags: a bracketed all-caps placeholder such as [YOUR EMAIL], the words TODO
 * or TBD, "lorem ipsum" and "to be announced". HTML input placeholder
 * attributes are fine: only their bracketed all-caps values would be flagged.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const checks = [
  { name: 'bracketed placeholder', pattern: /\[[A-Z]{2,}(?: [A-Z]{2,})*\]/g },
  { name: 'TODO or TBD', pattern: /\b(?:TODO|TBD)\b/g },
  { name: 'lorem ipsum', pattern: /lorem ipsum/gi },
  { name: 'to be announced', pattern: /to be announced/gi },
];

const SOURCE_EXT = /\.(?:ts|tsx|js|jsx|mjs|json|md|css|html|svg|txt)$/;
// Rendered pages and their RSC payloads: what a visitor or crawler receives.
const BUILD_EXT = /\.(?:html|rsc|body|meta|xml|txt|json)$/;

function walk(dir, accept, out = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      if (entry === 'node_modules' || entry === 'cache') continue;
      walk(path, accept, out);
    } else if (accept.test(entry)) {
      out.push(path);
    }
  }
  return out;
}

const files = walk(join(root, 'src'), SOURCE_EXT);
const built = join(root, '.next', 'server', 'app');
if (existsSync(built)) files.push(...walk(built, BUILD_EXT));
else console.warn('check-placeholders: no build output in .next/server/app; scanned src/ only.');

const problems = [];
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    for (const { name, pattern } of checks) {
      for (const match of line.matchAll(pattern)) {
        problems.push(`${relative(root, file)}:${index + 1}  ${name}: ${match[0]}`);
      }
    }
  });
}

if (problems.length > 0) {
  console.error(`check-placeholders: ${problems.length} problem(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-placeholders: ${files.length} files clean.`);
