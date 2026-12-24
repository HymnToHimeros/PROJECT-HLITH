/**
 * Fills the built-in character lists from nanoka.cc's public data files, a
 * community data site. Run: npm run data:nanoka
 *
 * Written per character: id, name, rarity, element, role, art and portrait
 * (nanoka's image files, checked to exist), release date, and a leak mark.
 * - Data comes from nanoka's newest build of each game (manifest "latest").
 *   When that build is newer than the live game ("live"), the characters in its
 *   "new" list are not released yet: they get `leak: { source }` and show as
 *   unverified, only when the user asks for leaks.
 * - Release dates: nanoka's own (HSR) where it has one; otherwise the date on
 *   the community wiki's character page (the day its first banner opened), at
 *   noon UTC+8 so the calendar day is the same on every server.
 * Codes are mapped through the tables below; an unknown code stops the script
 * instead of being guessed. Ids are the game's own, so they never change and
 * nobody's progress is orphaned.
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { shownName } from './kits/names.ts';
import { fetchWiki, infobox } from './schedule/wiki.ts';
import { stripTags } from '../src/core/text/markup.ts';

const ROOT = resolve(import.meta.dirname, '..');
const STATIC = 'https://static.nanoka.cc';
const WIKI = { hsr: 'honkai-star-rail.fandom.com', zzz: 'zenless-zone-zero.fandom.com' } as const;

interface Manifest {
  latest: string;
  live: string;
  new?: { character?: number[] };
}

// HSR: path codes → src/games/hsr roles, damage types → elements.
const HSR_PATH: Record<string, string> = {
  Warrior: 'destruction',
  Rogue: 'hunt',
  Mage: 'erudition',
  Shaman: 'harmony',
  Warlock: 'nihility',
  Knight: 'preservation',
  Priest: 'abundance',
  Memory: 'remembrance',
  Elation: 'elation',
  Finality: 'finality',
};
const HSR_ELEMENT: Record<string, string> = {
  Physical: 'physical',
  Fire: 'fire',
  Ice: 'ice',
  Thunder: 'lightning',
  Wind: 'wind',
  Quantum: 'quantum',
  Imaginary: 'imaginary',
};
const HSR_PATH_LABEL: Record<string, string> = {
  destruction: 'Destruction',
  preservation: 'Preservation',
  harmony: 'Harmony',
  remembrance: 'Remembrance',
  elation: 'Elation',
  finality: 'Finality',
};

// ZZZ: specialty and attribute codes. 204/300 confirmed by the agents' level-up
// chips in nanoka's detail files (Windbite / Lumiflux Chips).
const ZZZ_TYPE: Record<number, string> = { 1: 'attack', 2: 'stun', 3: 'anomaly', 4: 'support', 5: 'defense', 6: 'rupture', 7: 'armorer' };
const ZZZ_ELEMENT: Record<number, string> = { 200: 'physical', 201: 'fire', 202: 'ice', 203: 'electric', 204: 'windbite', 205: 'ether', 300: 'lumiflux' };

interface Out {
  id: string;
  name: string;
  rarity: 'top' | 'mid';
  element: string;
  role: string;
  releasedAt?: string;
  art?: string;
  portrait?: string;
  /** Tried when `portrait` doesn't exist; never written to the list. */
  portraitFallback?: string;
  source: string;
  leak?: { source: string };
}

const need = <T>(table: Record<string | number, T>, code: string | number, what: string, who: string): T => {
  const v = table[code];
  if (v === undefined) throw new Error(`Unknown ${what} code "${String(code)}" for ${who}. Add it to the table in scripts/import-nanoka.ts.`);
  return v;
};

async function getJson<T = Record<string, Record<string, unknown>>>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return (await res.json()) as T;
}

/** Names can carry game markup like <unbreak>999</unbreak>; keep the text only. */
const plain = (v: unknown) => stripTags(String(v));

function hsr(data: Record<string, Record<string, unknown>>): Out[] {
  return Object.entries(data).map(([id, c]) => {
    const role = need(HSR_PATH, String(c.baseType), 'path', id);
    // A raw text key where the name belongs is never shown (T39): "No name yet".
    let name = shownName(plain(c.en));
    // The Trailblazer's name is the player's choice; odd ids are Caelus, even Stelle.
    if (name === '{NICKNAME}') name = `Trailblazer · ${HSR_PATH_LABEL[role] ?? role} (${Number(id) % 2 ? 'Caelus' : 'Stelle'})`;
    const out: Out = {
      id,
      name,
      rarity: String(c.rank).endsWith('5') ? 'top' : 'mid',
      element: need(HSR_ELEMENT, String(c.damageType), 'element', id),
      role,
      art: `${STATIC}/assets/hsr/avatardrawcard/${id}.webp`,
      portrait: `${STATIC}/assets/hsr/avataricon/avatar/${id}.webp`,
      // Newer characters have no avatar/ picture yet; the shop icon is the same square portrait.
      portraitFallback: `${STATIC}/assets/hsr/avatarshopicon/${id}.webp`,
      source: 'nanoka.cc',
    };
    if (typeof c.release === 'number') out.releasedAt = new Date(c.release * 1000).toISOString();
    return out;
  });
}

function zzz(data: Record<string, Record<string, unknown>>): Out[] {
  return Object.entries(data).map(([id, c]) => {
    const icon = typeof c.icon === 'string' ? c.icon : undefined;
    return {
      id,
      // A raw text key where the name belongs ("Avatar_Female_Size03_Secilia", ZZZ 3.5 beta) is never shown (T39).
      name: shownName(plain(c.en)),
      rarity: c.rank === 4 ? ('top' as const) : ('mid' as const),
      element: need(ZZZ_ELEMENT, Number(c.element), 'attribute', id),
      role: need(ZZZ_TYPE, Number(c.type), 'specialty', id),
      ...(icon ? { art: `${STATIC}/assets/zzz/${icon}.webp`, portrait: `${STATIC}/assets/zzz/${icon.replace(/^IconRole/, 'IconRoleCrop')}.webp` } : {}),
      source: 'nanoka.cc',
    };
  });
}

/** Keep only image links that answer; a missing picture shows the hatched placeholder instead of a broken image. */
async function checkArt(list: Out[]): Promise<void> {
  const urls = list.flatMap((c) => [c.art, c.portrait, c.portraitFallback]).filter((u): u is string => Boolean(u));
  const ok = new Set<string>();
  for (let i = 0; i < urls.length; i += 16) {
    await Promise.all(
      urls.slice(i, i + 16).map(async (u) => {
        const res = await fetch(u, { method: 'HEAD' }).catch(() => undefined);
        if (res?.ok) ok.add(u);
      }),
    );
  }
  for (const c of list) {
    if (c.art && !ok.has(c.art)) {
      console.warn(`  no art for ${c.name} (${c.id})`);
      delete c.art;
    }
    if (c.portrait && !ok.has(c.portrait)) {
      if (c.portraitFallback && ok.has(c.portraitFallback)) c.portrait = c.portraitFallback;
      else {
        console.warn(`  no portrait for ${c.name} (${c.id})`);
        delete c.portrait;
      }
    }
    delete c.portraitFallback;
  }
}

/** Release dates from the wiki's character pages, for characters nanoka gives none. */
async function wikiDates(game: 'hsr' | 'zzz', list: Out[]): Promise<void> {
  const missing = list.filter((c) => !c.releasedAt && !c.leak && !c.name.startsWith('Trailblazer'));
  const pages = await fetchWiki(
    WIKI[game],
    missing.map((c) => c.name),
  );
  for (const c of missing) {
    const page = pages.get(c.name);
    const box = page ? infobox(page.text.slice(page.text.search(/\{\{(Agent|Character) Infobox/))) : {};
    const date = /^\d{4}-\d{2}-\d{2}/.exec(box.releasedate ?? box.release_date ?? '')?.[0];
    // The page must be this character's own page: its short or full name is ours.
    const clean = (n?: string) => n?.replace(/&shy;|\u00ad/g, '').toLowerCase();
    const same = [box.brief_name, box.name, page?.title].some((n) => clean(n) === c.name.toLowerCase());
    if (date && same) c.releasedAt = `${date}T04:00:00.000Z`;
    else console.warn(`  no release date for ${c.name} (${c.id})`);
  }
}

/**
 * Unreleased characters whose name HoYoverse has already revealed: shown under that name
 * (no leak code name), still marked as a leak until release, since only the name is official.
 */
const REVEALED: Record<string, Record<string, string>> = {
  // Aha, the Aeon of Elation, playable in 4.7: HoYoverse character preview, 15 Sep 2026
  // (https://www.siliconera.com/the-aeon-aha-will-be-playable-in-honkai-star-rail-4-7/); confirmed by the owner, 11 Oct 2026.
  hsr: { '1511': 'HoYoverse character preview, 15 Sep 2026' },
};

const manifest = await getJson<Record<string, Manifest>>(`${STATIC}/manifest.json`);
for (const [game, read] of [
  ['hsr', hsr],
  ['zzz', zzz],
] as const) {
  const m = manifest[game];
  if (!m) throw new Error(`nanoka manifest has no ${game}`);
  const raw = await getJson(`${STATIC}/${game}/${m.latest}/character.json`);
  const list = read(raw).sort((a, b) => Number(a.id) - Number(b.id));
  // A build newer than the live game: its new characters are unreleased (leaks).
  if (m.latest !== m.live && !m.latest.startsWith(`${m.live}+`)) {
    // Every character the newest build has and the live game's files don't is not out yet: a leak until a
    // version page announces it (import-schedule.ts then sets its release date). Not only nanoka's "new" list:
    // that names only the newest build's additions, so with two betas ahead (ZZZ 3.4 and 3.5) the 3.4
    // agents fell off it and, with no release date, counted as out. The "new" list also names reworked
    // characters (ZZZ 3.4: Vivian, Ju Fufu); a character the live files already have is out, never a leak.
    const live = new Set(Object.keys(await getJson(`${STATIC}/${game}/${m.live}/character.json`)));
    const fresh = new Set(list.map((c) => c.id).filter((id) => !live.has(id)));
    for (const c of list) {
      if (!fresh.has(c.id)) continue;
      c.leak = { source: `nanoka.cc, game files of build ${m.latest} (live is ${m.live})` };
      delete c.releasedAt;
      const revealed = REVEALED[game]?.[c.id];
      if (revealed) {
        c.leak = { source: `name: ${revealed}; kit and details: nanoka.cc, game files of build ${m.latest} (live is ${m.live})` };
        continue;
      }
      // Leakers use the game files' code name ("nihilux"), the files' display name can differ
      // ("Aeon ★ Aha"): show both so the character is found under either. The id never changes.
      const code = raw[c.id]?.icon;
      if (typeof code === 'string' && /^[a-z]+$/i.test(code) && code.toLowerCase().replace(/[^a-z0-9]/g, '') !== c.name.toLowerCase().replace(/[^a-z0-9]/g, '')) {
        c.name = `${code.charAt(0).toUpperCase()}${code.slice(1)} (${c.name})`;
      }
    }
  }
  await wikiDates(game, list);
  await checkArt(list);
  // No pictures from the wiki: it refuses them to other sites (a page on HLITH gets 404),
  // so they never show. A character without nanoka art shows "No art yet" until nanoka has it.
  writeFileSync(resolve(ROOT, `src/games/${game}/data/characters.json`), `${JSON.stringify(list, null, 2)}\n`);
  console.log(`${game}: ${list.length} characters (${list.filter((c) => c.leak).length} leaked, ${list.filter((c) => c.releasedAt).length} with a release date)`);
}
