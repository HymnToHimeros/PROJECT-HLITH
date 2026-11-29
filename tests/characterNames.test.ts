import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { NO_NAME, RAW_KEY, shownName } from '../scripts/kits/names.ts';

const ROOT = resolve(import.meta.dirname, '..');
const names = (game: string) => (JSON.parse(readFileSync(resolve(ROOT, `src/games/${game}/data/characters.json`), 'utf8')) as { id: string; name: string }[]).map((c) => [c.id, c.name] as const);

describe('character names never show a raw text key (owner ruling T39)', () => {
  it.each(['zzz', 'hsr'])('%s: no name in characters.json is a raw key; an unnamed leak reads "No name yet"', (game) => {
    for (const [id, name] of names(game)) expect(RAW_KEY.test(name.trim()), `${id}: ${name}`).toBe(false);
  });

  it('the import turns a raw key into "No name yet" and keeps real names', () => {
    expect(shownName('Avatar_Female_Size03_Secilia')).toBe(NO_NAME);
    expect(shownName('Sunbringer')).toBe('Sunbringer');
    expect(shownName('Aeon ★ Aha')).toBe('Aeon ★ Aha');
    expect(shownName('Soldier 0 - Anby')).toBe('Soldier 0 - Anby');
  });
});
