import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { buildDossier } from './vendor/makefun-game.ts';
const root = new URL('.', import.meta.url).pathname;
const out = process.env.MAKEFUN_OUTPUT_DIR || process.argv[2] || '/output';
mkdirSync(out, { recursive: true });
cpSync(root + 'game', out + '/game', { recursive: true });
cpSync(root + 'screenshots', out + '/screenshots', { recursive: true });
writeFileSync(out + '/dossier.json', buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
}));
console.log('dossier written to', out);
