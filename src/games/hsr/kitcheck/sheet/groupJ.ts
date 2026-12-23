/**
 * Group J, read with the seven questions (docs/logic/hsr-theory.md, Part A).
 * Every quote is word for word from src/games/hsr/data/kits.json (tested).
 *
 * Ellen and Astra Yao (HSR 4.8) share "Zoned In on Zero": both kits carry the same two paragraphs. Each side is read
 * once, on the sheet of the one whose Ultimate starts it, so nothing counts twice:
 * - Ellen's Ultimate gives Astra Yao an extra turn (Ellen's sheet).
 * - Astra Yao's Ultimate makes Ellen attack again (Astra Yao's sheet).
 */
import type { CharacterSheet, Condition } from '../types';

const LEVELS = 'Raises skill levels only; nothing for the team.';
const TECHNIQUE = 'Used before battle; not counted.';
const ICE = 'Deals Ice DMG only; nothing for the team.';
const QUANTUM = 'Deals Quantum DMG only; nothing for the team.';
const SELF_HER = 'Buffs only herself; nothing for the team.';

const ASTRA_YAO: Condition = { named: { ids: ['1515'], as: 'member', words: 'Astra Yao is in the team' } };

export const ellen: CharacterSheet = {
  characterId: '1514',
  name: 'Ellen',
  damage: {
    kinds: ['basic', 'skill', 'ultimate', 'follow-up'],
    uses: [],
    ignores: [],
    quotes: [
      { piece: 'skill-basic-atk-ice-sea-diving', quote: `Consumes all "Shark's Gotta Bite," inflicts the "Bite Mark" state on the primary target, and deals Ice DMG equal to 400% of Ellen's ATK to it.` },
      { piece: 'skill-skill-blizzard-du-jour', quote: "Then, deals Ice DMG equal to 400% of Ellen's ATK to that target" },
      { piece: 'skill-ultimate-welcome-to-the-ice-age', quote: "Deals Ice DMG equal to 400% of Ellen's ATK to all enemies" },
      { piece: 'skill-talent-better-call-bangboo', quote: `When "Sharkboo" takes action, they launch Follow-Up ATK, dealing Ice DMG equal to 600% of Ellen's ATK to one enemy.` },
      { piece: 'skill-talent-better-call-bangboo', quote: `When an ally character uses a Basic ATK, Skill, or Ultimate to attack, Ellen gains 1 "Shark's Gotta Bite."` },
    ],
  },
  entries: [
    {
      id: 'bite-mark',
      piece: 'skill-skill-blizzard-du-jour',
      quote: 'Inflicts the "Bite Mark" state on one designated enemy, increasing the Basic ATK DMG taken by 20%.',
      tag: 'Enemy: Basic ATK DMG taken +20%',
      gives: [{ stat: 'vulnerability', amount: '+20% (Basic ATK DMG)' }],
      to: 'enemy',
      limits: { kinds: ['basic'] },
      causes: 'debuff',
      setup: 'Ellen uses her Skill or "Ice Sea Diving"; when no enemy has it, the enemy with the highest HP gets it at the start of an ally\'s turn.',
    },
    {
      id: 'sharkboo-follow-up',
      piece: 'skill-talent-better-call-bangboo',
      quote: 'When "Sharkboo" takes action, they launch Follow-Up ATK',
      tag: 'Sharkboo: Follow-Up ATK',
      gives: [],
      to: 'enemy',
      causes: 'follow-up',
      setup: 'Nothing; "Sharkboo" is summoned when combat starts (SPD 200).',
    },
    {
      id: 'roaming-mode',
      piece: 'trace-roaming-mode',
      quote: "For every ally target (excluding Ellen) that provides Ellen with at least 1 active buff, Ellen's CRIT DMG increases by 64%. Up to a max of 2 ally targets can be taken into account for this effect. When 2 ally targets are taken into account, DMG dealt by Ellen additionally increases by 48%.",
      tag: '+64% CRIT DMG per teammate who buffs her',
      on: { teammate: { to: ['allies', 'teammates', 'chosen-ally'], words: 'a teammate who gives Ellen a buff' } },
      gives: [
        { stat: 'crit-dmg', amount: '+64% per teammate who buffs her, up to 2 (+128%)' },
        { stat: 'dmg', amount: '+48% with 2 such teammates' },
      ],
      to: 'self',
      setup: 'Teammates keep at least 1 buff on her.',
    },
    {
      id: 'zoned-in-astra-cleanse',
      piece: 'skill-talent-zoned-in-on-zero',
      quote: 'After Ellen uses Ultimate, dispels Crowd Control debuffs on Astra Yao',
      tag: 'Astra Yao: Crowd Control removed',
      on: ASTRA_YAO,
      gives: [{ stat: 'cleanse', amount: 'Crowd Control debuffs on Astra Yao' }],
      to: 'teammates',
      setup: 'Ellen uses her Ultimate.',
    },
    {
      id: 'zoned-in-astra-turn',
      piece: 'skill-talent-zoned-in-on-zero',
      quote: 'grants Astra Yao 1 extra turn in which she can insert the use of Ultimate.',
      tag: 'Gives Astra Yao an extra turn',
      on: ASTRA_YAO,
      gives: [],
      to: 'teammates',
      causes: 'extra-turn',
      setup: 'Ellen uses her Ultimate.',
    },
    {
      id: 'e2-sharkboo-follow-up',
      piece: 'eidolon-2',
      quote: 'After Ellen uses "Ice Sea Diving," "Sharkboo" immediately uses 1 instance of Follow-Up ATK.',
      tag: 'Sharkboo: Follow-Up ATK after "Ice Sea Diving"',
      gives: [],
      to: 'enemy',
      causes: 'follow-up',
      setup: 'Ellen uses "Ice Sea Diving" (3 or more "Shark\'s Gotta Bite").',
    },
  ],
  nothing: {
    'skill-basic-atk-saw-teeth-trimming': ICE,
    'skill-basic-atk-ice-sea-diving': 'Deals her own Ice DMG; the "Bite Mark" it inflicts is counted above.',
    'skill-ultimate-welcome-to-the-ice-age': 'Deals Ice DMG, more to targets with "Bite Mark"; nothing for the team.',
    'skill-technique-roaming-hunt': TECHNIQUE,
    'trace-diving-status': SELF_HER,
    'trace-dining-etiquette': 'Gives her own "Shark\'s Gotta Bite"; nothing for the team.',
    'eidolon-1': SELF_HER,
    'eidolon-3': LEVELS,
    'eidolon-4': SELF_HER,
    'eidolon-5': LEVELS,
    'eidolon-6': 'Ice RES PEN and extra turns for herself only; nothing for the team.',
    'signature-weapon': "No Shifts on Rainy Days buffs only the wearer; nothing for the team.",
  },
};

export const astraYao: CharacterSheet = {
  characterId: '1515',
  name: 'Astra Yao',
  entries: [
    {
      id: 'skill-atk',
      piece: 'skill-skill-shine-for-you-in-every-hue',
      quote: "Increases all ally targets' ATK by an amount equal to 24% of Astra Yao's ATK plus 300",
      tag: 'Allies: ATK +300 and 24% of hers',
      gives: [{ stat: 'atk', amount: "+300 + 24% of Astra Yao's ATK" }],
      scales: { stat: 'atk', quote: "by an amount equal to 24% of Astra Yao's ATK plus 300" },
      to: 'allies',
      setup: 'She uses her Skill (3 of her turns).',
    },
    {
      id: 'zone-dmg-taken',
      piece: 'skill-ultimate-astral-encore',
      quote: 'While the Zone is active, DMG taken by all enemies increases by 32%.',
      tag: 'Enemies: DMG taken +32%',
      gives: [{ stat: 'vulnerability', amount: '+32%' }],
      to: 'enemy',
      setup: 'She uses her Ultimate (the Zone lasts 4 of her turns).',
    },
    {
      id: 'zone-additional',
      piece: 'skill-ultimate-astral-encore',
      quote: 'After an ally character uses a Basic ATK to attack enemies, Astra Yao deals 1 instance of Quantum Additional DMG equal to 40% of her ATK to the target hit by this Basic ATK.',
      tag: "Her own Additional DMG after allies' Basic ATK",
      gives: [{ stat: 'own-damage', amount: "Quantum Additional DMG, 40% of Astra Yao's ATK per Basic ATK" }],
      to: 'enemy',
      limits: { kinds: ['basic'] },
      setup: 'Allies use Basic ATK while the Zone is active.',
    },
    {
      id: 'syncopation-basic-dmg',
      piece: 'skill-talent-play-the-galaxy-s-message',
      quote: `Each "Syncopation" increases DMG dealt by all ally targets' Basic ATK by 5.0%.`,
      tag: 'Allies: Basic ATK DMG +5% per Syncopation',
      gives: [{ stat: 'dmg', amount: '+5% per "Syncopation", up to 10 (+50%)' }],
      to: 'allies',
      limits: { kinds: ['basic'] },
      setup: 'Allies attack: 1 "Syncopation" each (up to 10, 3 of her turns).',
    },
    {
      id: 'zoned-in-ellen-cleanse',
      piece: 'skill-talent-zoned-in-on-zero',
      quote: 'After Astra Yao uses Ultimate, dispels Crowd Control debuffs on Ellen',
      tag: 'Ellen: Crowd Control removed',
      on: { named: { ids: ['1514'], as: 'member', words: 'Ellen is in the team' } },
      gives: [{ stat: 'cleanse', amount: 'Crowd Control debuffs on Ellen' }],
      to: 'teammates',
      setup: 'She uses her Ultimate.',
    },
    {
      id: 'zoned-in-ellen-attacks',
      piece: 'skill-talent-zoned-in-on-zero',
      quote: `immediately triggers Ellen's "Saw Teeth Trimming" and additionally grants Ellen 1 "Shark's Gotta Bite." After this "Saw Teeth Trimming" attack ends, triggers Ellen's "Ice Sea Diving" 1 more time.`,
      tag: 'Ellen: extra "Saw Teeth Trimming" and "Ice Sea Diving"',
      on: { named: { ids: ['1514'], as: 'carry', words: 'Ellen is the damage dealer' } },
      gives: [{ stat: 'extra-dmg', amount: 'an extra "Saw Teeth Trimming" and "Ice Sea Diving" per Astra Yao Ultimate' }],
      to: 'teammates',
      setup: 'She uses her Ultimate.',
    },
    {
      id: 'nevernight-dmg',
      piece: 'trace-nevernight-tour',
      quote: 'While holding "Syncopation," increases DMG dealt by all ally targets by 40%.',
      tag: 'Allies: DMG +40%',
      gives: [{ stat: 'dmg', amount: '+40%' }],
      to: 'allies',
      setup: 'She holds "Syncopation" (an ally attacked in her last 3 turns).',
    },
    {
      id: 'e1-true-dmg',
      piece: 'eidolon-1',
      quote: 'While the Zone is active, after an ally character uses an attack that deals Basic ATK DMG, they additionally deal 1 instance of True DMG equal to 24% of this attack\'s total DMG to the hit target with the highest current HP.',
      tag: 'Allies: Basic ATK adds 24% True DMG',
      gives: [{ stat: 'extra-dmg', amount: "True DMG, 24% of the ally's attack" }],
      to: 'allies',
      limits: { kinds: ['basic'] },
      setup: 'Allies attack with Basic ATK DMG while the Zone is active.',
    },
    {
      id: 'e2-atk',
      piece: 'eidolon-2',
      quote: "Skill additionally increases all ally targets' ATK by an amount equal to 12% of Astra Yao's ATK.",
      tag: 'Allies: ATK +12% of hers more',
      gives: [{ stat: 'atk', amount: "+12% of Astra Yao's ATK" }],
      scales: { stat: 'atk', quote: "by an amount equal to 12% of Astra Yao's ATK" },
      to: 'allies',
      setup: 'She uses her Skill (3 of her turns).',
    },
    {
      id: 'e2-crit-dmg',
      piece: 'eidolon-2',
      quote: `Each "Syncopation" additionally increases all ally targets' CRIT DMG by 4%, up to a max increase of 40%.`,
      tag: 'Allies: +4% CRIT DMG per Syncopation',
      gives: [{ stat: 'crit-dmg', amount: '+4% per "Syncopation", up to 40%' }],
      to: 'allies',
      setup: 'Allies attack: 1 "Syncopation" each (up to 10).',
    },
    {
      id: 'e6-res-pen',
      piece: 'eidolon-6',
      quote: "While the Zone is active, all ally targets' All-Type RES PEN increases by 20%.",
      tag: 'Allies: +20% RES PEN',
      gives: [{ stat: 'res-pen', amount: '+20%' }],
      to: 'allies',
      setup: 'She uses her Ultimate (the Zone lasts 4 of her turns).',
    },
    {
      id: 'lc-action-advance',
      piece: 'signature-weapon',
      quote: "After the wearer uses their Ultimate, advances all allies' actions by 24%.",
      tag: 'Allies: action +24% after her Ultimate',
      gives: [{ stat: 'action-advance', amount: '+24%' }],
      to: 'allies',
      setup: 'She uses her Ultimate.',
    },
    {
      id: 'lc-our-melody',
      piece: 'signature-weapon',
      quote: `the wearer gains "Our Melody," which increases all allies' CRIT DMG by 40%, lasting for 4 turn(s).`,
      tag: 'Allies: +40% CRIT DMG (Our Melody)',
      gives: [{ stat: 'crit-dmg', amount: '+40%, 4 turns' }],
      to: 'allies',
      setup: 'She uses her Ultimate.',
    },
  ],
  nothing: {
    'skill-basic-atk-pirouette-pianissimo': QUANTUM,
    'skill-technique-an-overture-in-reverie': TECHNIQUE,
    'skill-basic-atk-cadenza-cascade': QUANTUM,
    'skill-basic-atk-minuet-pianissimo': QUANTUM,
    'trace-fantasia-scale': SELF_HER,
    'trace-filigree-aria': 'Her own Energy; nothing for the team.',
    'eidolon-3': LEVELS,
    'eidolon-4': 'Raises her own DMG multipliers; nothing for the team.',
    'eidolon-5': LEVELS,
  },
};

export const groupJ: CharacterSheet[] = [ellen, astraYao];
