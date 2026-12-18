// Minimal dossier builder for make.fun game entries.
// Walks the output directory, records every shipped file with its size
// and sha256, and returns a deterministic JSON manifest the judge reads.
// No timestamps, no absolute paths: two runs over the same tree produce
// byte-identical output.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export interface DossierLimits {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
  game_path_max_bytes: number;
}

interface FileEntry { path: string; bytes: number; sha256: string }

function walk(root: string, dir: string, acc: FileEntry[]): void {
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(root, full, acc);
    else {
      const data = readFileSync(full);
      acc.push({
        path: relative(root, full).split(sep).join('/'),
        bytes: data.length,
        sha256: createHash('sha256').update(data).digest('hex'),
      });
    }
  }
}

export function buildDossier(outDir: string, limits: DossierLimits): string {
  const files: FileEntry[] = [];
  walk(outDir, outDir, files);
  const game = files.filter(f => f.path.startsWith('game/'));
  const shots = files.filter(f => f.path.startsWith('screenshots/'));
  const dossier = {
    schema: 'makefun/game-dossier/v1',
    entry: 'game/index.html',
    limits,
    totals: {
      files: files.length,
      game_files: game.length,
      game_bytes: game.reduce((n, f) => n + f.bytes, 0),
      screenshots: shots.length,
      screenshot_bytes: shots.reduce((n, f) => n + f.bytes, 0),
    },
    files,
  };
  return JSON.stringify(dossier, null, 2) + '\n';
}
