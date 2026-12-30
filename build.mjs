// Run after changing files: node build.mjs   Lists all app files for offline use and gives the saved copy a new version.
import { readdirSync, readFileSync, writeFileSync } from 'fs'; import { createHash } from 'crypto';
const list = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? list(d + '/' + e.name) : [d + '/' + e.name]);
const f = ['css', 'js', 'content', 'fonts', 'icons', 'vendor'].flatMap(list).concat('index.html', 'manifest.webmanifest', 'audio/index.json').sort();
const h = createHash('sha1'); for (const x of f) h.update(readFileSync(x)); const a = createHash('sha1'); for (const x of list('audio').sort()) a.update(readFileSync(x));
let s = readFileSync('sw.js', 'utf8').replace(/const C = '[^']*', AUDIO = '[^']*'/, `const C = 'los-${h.digest('hex').slice(0, 8)}', AUDIO = 'los-audio-${a.digest('hex').slice(0, 8)}'`).replace(/\/\*SHELL\*\/\[[^\]]*\]/, '/*SHELL*/' + JSON.stringify(['./', ...f]));
writeFileSync('sw.js', s); console.log(f.length, 'files');
