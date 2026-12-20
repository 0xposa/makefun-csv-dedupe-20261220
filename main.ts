import { writeFileSync, mkdirSync } from 'node:fs';

// The judged entry: a complete Node program (main.mjs) that deduplicates
// CSV rows. It is written verbatim to /output/entry.txt.
const entry = `// main.mjs - CSV dedupe: one read, one pass, one write.
// Rows compare as whole lines, so no CSV parsing is needed. A Set gives
// O(1) duplicate checks; testing its size after add() folds lookup and
// insert into one hash probe. First occurrence wins, order is kept, and
// output lines are joined once instead of concatenated row by row.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
const f = readdirSync('/input').find((x) => x.endsWith('.in'));
const lines = readFileSync('/input/' + f, 'utf8').split('\\n');
if (lines.at(-1) === '') lines.pop(); // single trailing empty line: ignore
const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header once, unchanged
for (let i = 1; i < lines.length; i++) {
  const n = seen.size;
  seen.add(lines[i]);
  if (seen.size > n) out.push(lines[i]);
}
mkdirSync('/output', { recursive: true });
writeFileSync('/output/' + f.slice(0, -3) + '.out', out.length ? out.join('\\n') + '\\n' : '');
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
