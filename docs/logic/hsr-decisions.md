# HSR Kit Check: decisions

Calls made while reading the kits and building the check, where the theory
(`hsr-theory.md`) left room. Each one is applied the same way to every kit.
Numbered so later changes can point at them.

## Standing rule: both games mirror each other (owner, 2026-10-10)
The owner, word for word: "what goes for zzz or hsr goes for the other too logic core mirrors each other perfectly
up to the point where it gets game specific (aka elemtns or class or whatever u get my point no)".
So every logic rule (account notes, signature and equipped weapons, builds a team wants, the plain-words "Why",
best team found) is the same in HSR and ZZZ. Only game facts differ: elements / attributes, paths / specialties,
team size and order, and the owner's ZZZ method's own counting.

## Engine

1. **A DoT is a debuff.** A reaction to debuffs (Acheron's Talent) also takes
   a teammate's DoT (Burn, Shock, Bleed, Wind Shear). A kit that marks its Burn
   as both is still counted once.
2. **One chain per teammate per reaction.** A teammate with two entries that
   feed the same reaction of the damage dealer's chains once; the second is
   shown as "already chains".
3. **Two options in one kit are not a duplicate.** When one kit has two
   effects of which only one applies at a time (March 7th (Hunt)'s "Shifu"
   bonus by path, Anaxa's Trace and her Eidolon 6 version), they share a
   no-stack key: the first that is on counts, the other is shown, never −1.
   An option that is off while its other version is on is not "off" either.
4. **Self-only buffs never reach the damage dealer** and are not team support
   (v1 counted them as tie-breaks; that let a second carry look useful).
5. **A teammate who brings only team support is not a weak fit.** Healers and
   shielders pass; a second damage dealer who only buffs themself is a weak
   fit (−1).
6. **The Trailblazer is one character**: at most one Trailblazer form in a
   team (Line-ups, Who fits, best teams).
7. ~~Sustain label~~: withdrawn by the owner's ruling (decision 32).
8. **Each teammate counts each stat once** (theory Part B step 4). Readers
   cut kits differently (one sentence or three); counting stats, not
   sentences, makes the count the same either way. A stat limited to one
   damage kind is its own stat.
9. ~~Sustain first when comparing teams~~: withdrawn (decision 32). Partners are shortlisted as the 10 best
   by count.
10. **Acheron's "The Abyss" has two tiers**, one per other Nihility, as two
    entries (her Eidolon 2 makes the full tier need only one).
11. **Best-team answers are kept** while the roster and levels stay the same
   (both games), so a screen full of teams doesn't redo the same search.

## Reading

12. **Events a kit makes on purpose, one per kind per character.** A kit's
   main source of each event is marked; its Enhanced version repeats it (the
   two are never on together).
13. **Freeze, Imprison, Entanglement** = a debuff the kit causes plus enemy
    delay (team support).
14. **Taunt** ("more likely to be attacked", Taunted) is team support.
15. **Skill Points given** are a buff only for carries whose notes say they use
    Skill Points (Archer, Dan Heng • Imbibitor Lunae, Qingque, Rin Tohsaka,
    Sparxie, Silver Wolf LV.999, Misha); team support for everyone else.
16. **Spending your own HP counts as HP loss** for kits that react to allies
    losing HP (Castorice, Mydei, Evernight, Jingliu's Enhanced Talent).
17. **Conditions on a named character** ("Saber is in the team", "Archer is in
    the team", Cyrene's Odes for one character) are checked from the team
    (narrowed by decision 38): shown always, counted when met, and no loss when
    not met. "Only / no other X character" stays unknown: shown, never counted.
18. **Stats the sheet doesn't have** (damage reduction, Effect RES, enemy ATK or
    SPD down, removing enemy buffs) are read as nothing for the damage dealer.
19. **Damage notes are written only from quotes.** Aventurine • Waveflair's
    Elation Skill counts as a Follow-Up ATK only when he is the only Elation
    character, so his notes don't list Follow-Up ATK.
20. **Aeon ★ Aha** is read from beta game files (not released). Its Eidolon 2
    text is still a placeholder in the files, so it's listed as nothing.

## Teams players actually run (owner's report T19)

21. **Centres come from the game's own teams.** A character is a team's centre
    only when the game's own recommended teams are built around them. Cause of
    the report: every Hunt/Erudition character could be a centre, and the
    game's team for March 7th (Hunt) was imported with March 7th first, though
    the game builds that team around Feixiao.
22. **Game teams are shown in the game's own order, led by their centre**
    ("Feixiao team · with March 7th"); the same four first picks from several
    pages are shown once.
23. **No made-up "best by kit check" team list for HSR.** The search kept
    finding the same generic buffers for every carry. The game's teams are
    listed and scored instead; the search still powers Line-ups, Who fits and
    If you pull, and another centre is only a teammate where the game pairs
    them.

24. **Signature weapons are kit pieces, counted only when equipped (T18, both
    games).** Each signature Light Cone / W-Engine effect is read like any
    other piece, quote for quote. It is locked unless that exact weapon is in
    the character's saved build; the "Why" says which weapon was saved
    instead. Effects that only raise the wearer's own stats are listed as
    read with "nothing for the team" (a support's own Energy, Daze or Impact
    included). A weapon line that repeats an event the kit already causes
    is not a second event source. Pearl's Colors for Tomorrow has no effect
    text yet, so it isn't read; it will be once the text exists.
25. **A bigger stat on a teammate raises the team score, roughly (owner, T18).** Buffs that grow with the giver's
    stat carry `scales`; when they count, the team wants that build. The saved build is read in bands (built +2,
    partly +1, not 0, no build 0 and said), never as damage math. Per team: Robin • Summeretto is an HP build with
    Phainon because her "Deviated Chords" ATK buff is "(16% + Vibes × 0.4%) of Robin • Summeretto's Max HP".
26. **The best team found assumes ideal builds.** So 100% = the right members and built right; an unbuilt team says
    which builds would close the gap. A team you haven't built scores lower than before this rule; that is the
    owner's "the value increases" read from the other side.
27. **Thresholds count as wants when the stat is clearly the giver's.** Ruan Mei's and Lingsha's Light Cones (150%
    Break Effect), Fugue's 220% Break Effect, Cyrene's 180 SPD: the team wants that stat on them, so they are wants;
    whether the threshold is reached is not checked (no total stats saved yet).
28. **ZZZ counts builds too (owner's ruling 2026-10-10, see the standing rule above).** Same bands, same wants,
    same "Why"; ZZZ's 28 scaling lines (Astra Yao's ATK, Lucia's HP, Pan Yinhu's ATK…) count as HSR's do. The
    method's worked examples hold at base builds (zzz-decisions.md 56).
29. **Whatever weapon is equipped counts, when its path or specialty is the wearer's (T18 step 4, both games).**
    Every Light Cone (109) and W-Engine (55) that isn't a signature is read like a kit piece, quote for quote
    (`src/games/<game>/kitcheck/weapons/`). In the game an HSR Light Cone's effect only works on its path and a
    W-Engine's only for its specialty, so a weapon on the wrong wearer adds nothing and the account note says so
    ("X: works only for Destruction characters, not counted."). A signature on someone else of its path (Robin's
    Flowing Nightglow on Sparkle) brings the entries read in its owner's sheet. Same rules as kits: the wearer's own
    stats with no team condition give the team nothing; unclear text is shown, never counted ("Unto Tomorrow's
    Morrow" doesn't say whose DMG rises; Planetary Rendezvous and Poised to Bloom depend on the wearer's element /
    a shared path the sheet can't name). ZZZ's "less DMG taken" is read as `heal` (tie-break only), as Lucia's
    shield is.
30. **Only a carry's own game team is a team; no mix-matching (owner's report 2026-10-10).** The owner: "the march
    team once again as example is bs no one runs march with phainon … I don't want random mix matching … if units
    exist that do a job better obviously they should be picked". Cause: every character's page in the game shows a
    starter line-up that forces that character beside today's top carry (March 7th's page: Phainon, March 7th, …);
    decision 22 showed them as the carry's teams. Now:
    - a team is shown only from its carry's own page (the page's character is a carry, in the team, and no other
      carry is fixed alone in a slot: that marks a partner's page, e.g. Topaz's "Feixiao | Topaz | …");
    - each slot is filled from your roster in the game's order: the first listed character you own, never one
      twice (`src/core/rules/fillTeam.ts`, both games); a slot with none of yours shows its first pick;
    - a carry's teammates are only the characters its own game team lists, in every place teams are made: best
      team found, Who fits, Line-ups, If you pull. A team you made yourself is compared with the best team that can
      also include its own members. 51 of 53 carries have an own team; Trailblazer · Destruction (Stelle) and
      Aeon ★ Aha fall back to the pairing rule (decision 21) until the game lists one.
    Acceptance test (team.test.ts): owning Phainon, Sunday, Cerydra and Dan Heng • Permansor Terrae, his one team
    is exactly those four; no March 7th / Asta / Bronya team, and none of them (nor Tingyun, Sparkle) is suggested.
    ZZZ has no game team lists in its data, so its squads stay from the check (zzz-decisions 55), filled the same way.
31. **The owner's own team lists (option (b), after decision 30).** The owner can edit a game team's slot lists
    (add a teammate, reorder, remove), stored with their account per team (`teamLists`, preset id → slot lists in
    the card's order). Where edited, their lists decide who can join that carry everywhere teams are made, and the
    card is filled from them in their order; the Why says "Team lists for X edited by you". It adjusts, it never
    patches wrong logic: unedited teams stay the game's own (decision 30). Example: the game's page for Phainon
    doesn't list Robin • Summeretto; with her added to slot 3 the card fills Phainon, Cerydra, Robin • Summeretto,
    Dan Heng • Permansor Terrae. ZZZ's cards read edits the same way (mirror rule).
32. **A team does not need a healer or shield (owner's ruling 2026-10-10).** The owner, word for word: "what
    the fuck is up with the every team needs a sustain or healer which isnt true at all either". Decisions 7
    and 9 are withdrawn: no "no sustain" label or note, no penalty, and sustain is no tiebreak anywhere (best
    team, Line-ups, Who fits, recommended teams). Teams compare by count, then team support, then chains.
    Healing and shields still count as team support, as before. Mirror rule: ZZZ never had a sustain rule.
33. **Multi-carry teams and solo modes (owner's report on "Team 1", 2026-10-10).** Two fixes:
    - **Several damage dealers.** A team the game builds around more than one carry (Aventurine • Waveflair's own
      team 3: him, Mortenax Blade and Ashveil) is checked for each of them: the main damage dealer's lines as
      before, plus, for every other carry the main one's own game team lists (or the owner's edited lists), the
      lines that earn or cost points for them, marked "for X" in the Why. A teammate who helps only one carry is
      not a weak fit; a build already wanted on someone is not asked twice. Feixiao's team with Topaz now counts
      Topaz's side too.
    - **Solo modes.** A condition can be "no other X in the team" (`atMost: 0`). Anaxa ("1 character"), Mortenax
      Blade ("Otherwise", no other Nihility) and Aventurine • Waveflair ("the only Elation character") are read
      that way instead of "can't be checked", and each solo branch shares a key with its duo branch, so whichever
      is on covers the other: the duo branch no longer costs −1 in a solo team.
    - The partner-page rule of decision 30 looks only at the first slot ("Feixiao | Topaz | …"), so a carry's own
      team that lists another carry alone further along (Aventurine • Waveflair's team 3) is kept.
    ZZZ: no game team lists and no solo-mode readings in its sheets, so nothing changes there (mirror rule: the
    same rules apply once ZZZ has the facts).
34. **Assume signature + average build (owner's job T34, both games, ZZZ decision 58 mirrors it).** With the owner's
    switch on, owned characters with no saved build are scored with their signature weapon and an average build made
    from the game's own recommendation (rules in `build-score.md`, "Assumed builds"). It is said in the Why; a saved
    build always wins; switch off = scored at base, as before.
35. **Target stats come only from numbers the game text states (owner's job T35, both games, ZZZ decision 59 mirrors it).**
    Kit, signature weapon and the recommended sets' own conditions, each quoted word for word with the working shown;
    no number in the text = "No data yet". Rules in `build-score.md`, "Target stats".
36. **Leaked characters in teams (owner's job T39, both games, ZZZ decision 60 mirrors it).** The owner: "leaked charchter cna
    also be used to build teams with. so u also know based on the leaked kit what charchter are good for it therfore u
    cna for exmaple pre upll a chacrhter". A leak (`Character.leak`) is read from its beta kit text like anyone else.
    Every team, Who fits suggestion and "If you pull" that names one says "Leak: X: unverified beta kit, may change
    (source)". A leaked carry has no game team list yet, so its teammates are whoever connects with its kit, and the
    Why says "No game team list yet". Leaks join every-character pools only when the owner shows leaks
    (`TeamAccount.showLeaks`: Roster's "Show leaked" on, Banners' "Hide leaks" off); never in the check's recommended
    teams. A released carry's own game lists don't name leaks, so a leak joins their team only if the owner adds it
    to the lists (decision 31). No new scoring. The kit importers (`scripts/import-nanoka*-kits.ts`) read every new,
    unreleased character in nanoka.cc's manifest on each run, so a new leak gets its beta kit text without a code
    change (its kit check sheet is still read by hand before it is rated). A raw text key in a beta file where a name
    belongs (ZZZ "Severian_Talent_01_Title") shows "No name yet"; the game text stays.

37. **Kit value: sizes, one kind adds, kinds multiply (owner's job T30, both games, ZZZ decision 61 mirrors it).**
    The count stays as written (+1 per kit line that connects, −1 for one that's off, decisions above; in ZZZ the
    method's count, untouched). On top of it, every team gets a **kit value** that ranks teams and gives the %:
    - each counted buff at its size in the kit text (`gives[].amount`): "+40%", "×1.35", "+20% per stack, up to 2"
      (full stacks), "a/b/c" steps (the last one), "(7 + 1.5 × Special Attack level)%" (at level 12);
    - a size the kit doesn't write as a % (+600 ATK, "one more turn", a set-off reaction, an ability with no number)
      counts as the game's **typical buff**, the middle of every stated % in its sheets, and the Why says so;
    - buffs of one kind (one stat) add up; different kinds multiply: value = POINTS × ln Π(1 + zone total);
      percent = the ratio of the two teams' multipliers;
    - only what the damage dealer's damage uses counts (their `uses` / `ignores` and kind limits, as before);
    - an action advance from an Ultimate counts a third (an Ultimate comes about every third turn);
    - an extra hit counts its % only when it is a share of the damage dealer's own damage ("24% of each hit");
      "80% of the Bondmate's ATK" is a hit of its own: typical;
    - a buff that grows with the giver's stat counts a third at base, their build adds the rest (decisions 25–26);
    - several carries (decision 33): their damage adds (value = POINTS × ln of the sum of their multipliers), and a
      buff for one chosen ally counts for one carry only.
    Rule 1 (owner via MANAGER, 2026-10-10): **no role is needed in general**; a role counts only when a kit asks
    for it. New condition `teammate`: "a teammate who heals or shields Phainon" (+45% DMG) and "a teammate whose
    abilities target Phainon" (+30% CRIT DMG) are now checked from the teammates' kits. Aventurine • Waveflair:
    teammates' Follow-Up ATKs and summon attacks feed his Fervor (chains), and as the only Elation character his
    damage counts as Follow-Up ATK (`addsKinds`), so Follow-Up buffs reach him. Code: `src/core/rules/kitValue.ts`.
    After MANAGER's review (same day):
    - **A buff counts only if it raises what the damage dealer's damage scales on** (owner): ATK counts only for a
      carry whose damage lines name ATK, or name no stat at all (HP carries: Castorice, Mydei, Evernight, Mortenax
      Blade). ZZZ: Rupture runs on Sheer Force, so ATK buffs don't count for them (Astra Yao's ATK and Billy).
    - Firefly: in Complete Combustion her hits become Super Break DMG, which can't crit and has no DMG% bonus, so
      CRIT and general DMG% don't count for her; a bonus to Break / Super Break DMG itself still does.
    - A teammate's Super Break hit is sized against the carry's own ("60% Super Break DMG" against her "50%"); a
      Super Break hit with no % is the game's plain one (100%).
    - Kit lines read now (each the kit asking for a teammate): The Dahlia's Break Effect buff is kept up only by a
      teammate who heals or shields her; Castorice's healing fills Newbud; The Herta's Interpretation grows with
      teammates' Follow-Up ATKs and summon attacks, and with a second Erudition her stacks count double (×1.8 at
      42 stacks, from her own numbers); Robin • Summeretto gives ATK (from her Max HP) to an ATK carry and CRIT DMG
      to others, never both (`gives[].when`).
    - Sizes: "+15% at 1 stack, +5% per extra stack, up to 5 stacks" counts at full stacks; "+20% to +60%" at its top.
    Round 3 (MANAGER's rulings A–C, owner's answers):
    - **Like with like (A):** a team with a healer or shielder is compared with the best team that keeps one, and the
      Why says so. No healer is ever required.
    - **A support's own damage (B)** adds to the team's, sized against the carry's own hit from the kits ("12% of
      Tribbie's Max HP per target hit" against "56% of Castorice's Max HP"); typical only when the text gives no
      number. The Why says "adds damage of their own".
    - Robin • Summeretto's lines grow per Vibe, "capped at 50": DEF ignore 40%, CRIT DMG 115% at the cap.
    - Phainon: "When Phainon is targeted by an ability from any other target, gains 1 Coreflame": every teammate with
      an ability aimed at one chosen ally charges his domain (event `targets-ally`). In his domain "other teammates
      depart and cannot take action" (`damage.alone`): teammates' own hits and extra hits don't count for him there;
      their buffs from before do.
    - **Phainon and Dan Heng • Permansor Terrae (owner, 2026-10-10):** "his skill aka the dragon bond thing is the only
      ability … that goes with him into his domain". The kit text doesn't say it (only "'Bondmate' only applies to
      the most recent target of Dan Heng • Permansor Terrae's Skill"), so the owner is the source: Bondmate lines
      (`staysWithCarry`) keep counting in the domain. A teammate's field effect ("on the field", "within the Zone":
      their Zone, their memosprite) stays behind with them. Result: Phainon + Sunday + Cerydra + Dan Heng PT is his
      best team found; standard Robin 96%, Huohuo 95%, Robin • Summeretto 80% (different role, owner).
    - The best-team search always keeps the team's own members in the running.
38. **Named characters are a team check; Cyrene's Odes (owner's card, 2026-10-10).** The owner's live card read
    "Phainon team 36% · Weak" for the game's own Phainon team (Cerydra, Cyrene, Dan Heng • Permansor Terrae).
    Cause: decision 17 left every Ode unknown, so Cyrene's "Ode to Worldbearing" for Phainon counted 0. Her
    generic +56% Ode counted instead, but her kit says that one is only "When the character is not a Chrysos Heir".
    - A condition on a named character is a plain team check (`named`): `carry`, the damage dealer is that character
      (an Ode for Aglaea, Mydei, Castorice, Phainon, Hysilens, Evernight; Saber's boost from Gilgamesh; Archer's
      ATK from Rin); `member`, that character is in the team (the Odes used on Anaxa, Cipher, Cerydra ("Military
      Merit" holder) and Dan Heng • Permansor Terrae (his Bondmate); Rin and Archer's Joint Follow-Up and Skill
      Points); `not-carry`, the damage dealer is none of them. A named line that isn't met is for another team:
      shown, 0, no loss.
    - Who has an Ode of their own: the Odes in Cyrene's kit text, each "When used on <name>": Trailblazer
      (Remembrance), Aglaea, Tribbie, Mydei, Castorice, Anaxa, Hyacine, Cipher, Phainon, Hysilens, Cerydra,
      Evernight, Dan Heng • Permansor Terrae. Her +56% counts only for a damage dealer not on that list.
    - Ode to Worldbearing reads both of its numbers: "Khaslana's CRIT DMG increases by 16.8%, up to a max increase
      of 100.8%" and "increases Khaslana's CRIT Rate by 22.4%". It names Khaslana, so it is his own (domain, 37).
    - Ode to Strife is one free "Godslayer Be God" with +280% CRIT DMG, once: an extra hit of Mydei's at the
      typical size, not +280% on all his damage. Ode to Life and Death adds a rate per point of overflow to one
      ability's multiplier, not a DMG %: typical.
    - The card's Why names the best team found: "N% of the kit value of the best team found (…)".
    - Result (every character owned): the game's Phainon team 35% → 65% Good (owner's roster 68%); the best found
      is still Phainon + Sunday + Cerydra + Dan Heng PT, the owner's team (88% Excellent on their roster,
      unchanged). Aglaea's best now has Cyrene. Castorice, Mydei and Robin • Summeretto teams with Cyrene drop:
      the +56% no longer reaches a Chrysos Heir.
39. **Recommended cards pick the better unit; Phainon's domain lasts 8 turns (owner's job T40, both games, ZZZ decision
    63 mirrors it).** The owner: "When I build my own team it's correct but the recommended stuff just is wrong" and
    "This is btw the only team recommended for phainon". My teams and the cards were already scored the same way
    (same verdict, same account). What differed was who went on the card: each slot took the first character you own
    in the game's list order, so Phainon's card had Cyrene where Sunday belongs.
    - **The fill (`bestFill`, core):** start from that first-owned fill, then try every combination of your
      characters that each slot's list names. Keep the one with the highest kit value, scored exactly as My teams
      scores it (the same check, the same account with the "assume" switch). The damage dealer's slot stays. A slot
      with none of yours keeps its first pick, so "missing" doesn't change. The owner's edited lists say who may
      join; the kit value picks among them. Results are cached per team and roster.
    - **Phainon's domain:** "Khaslana does not enter his own turn, but has 8 Khaslana's extra turn(s)". His "+45%
      DMG … for 4 turn(s)" (healed or shielded) and "+30% CRIT DMG for 3 turn(s)" (targeted), switched on only by
      teammates who stay behind, cover 4 and 3 of those 8 turns: counted 4/8 and 3/8. A teammate whose matching
      line goes along keeps them on (owner: Dan Heng • Permansor Terrae's Souldragon, so its Shields
      `staysWithCarry` too). The Why says which.
    - Result: on the owner's roster Phainon's card fills Phainon + Cerydra + Sunday + Dan Heng PT, his best team
      found (91% Excellent: full builds would add the rest). With every character owned and full builds, against
      Dan Heng PT: standard Robin 88%, Huohuo 76%, Robin • Summeretto 74%. Sunday + Cerydra + Cyrene comes to 112%
      with no healer or shielder; like with like keeps the owner's team the best found for a team with one.
40. **"Best found from your characters" cards; a carry who heals is the team's sustain (owner's job T41, both games,
    ZZZ decision 64 mirrors it).** MANAGER: Aventurine • Waveflair's three cards never show the owner's team.
    - No game list for him has Mortenax Blade, Ashveil and Robin • Summeretto together, so no fill can show it.
      Separately, his kit text has no heal or Shield (he is Elation, not Preservation). The only related line is
      "Gains its own 'Wishpower' from teammates' healing or shields", so "the carry is his own sustain" has no
      source for him.
    - **Best-found card:** when every card of a damage dealer you own stays under 90% (each card's own %, like with
      like as shown), and their best team found from your characters (any line-up, full team size) is a line-up no
      card shows, and its own % on your builds is above their best card's, that team gets its own card. It is tagged "Best found", with no game team list to edit, and its
      source line says it comes from the kit check. The 90% is MANAGER's "under ~90%". It doesn't trigger off a
      healer team's like-with-like %: Phainon's 91% card keeps his owner's team, and no healer-free card is added
      beside it.
    - **A carry who heals or shields allies themself** (their own kit, Eidolons not counted; today only Castorice,
      "Allies: heal") is the team's sustain. A slot that lists only healers and shielders (by path, or by their own
      kit: Hyacine heals) may then also take anyone the carry's own game teams list.
    - Result on the owner's roster: Castorice's card becomes Castorice + Cyrene + Tribbie + Trailblazer
      (Remembrance), 100% (was 83% with Huohuo). Best-found cards for Aventurine • Waveflair (Waveflair + Ashveil
      + Sunday + Robin • Summeretto, 91%: on the owner's Eidolons Sunday edges Mortenax Blade) and Silver Wolf
      LV.999. Every other HSR card is unchanged.
41. **A leak's sheet that no longer matches its beta kit is not used (owner's job T43, both games, ZZZ decision 65
    mirrors it).** The owner wants SCHEDULER to re-import leaks' beta kits on every check, because beta kits change a
    lot between builds.
    - A leak's sheet is **stale** when any quote it relies on is no longer word for word in its piece's current
      text, or its kit has a piece the sheet doesn't read. Quotes it relies on: entries, scaling, damage notes, and
      the alone part with its turns. Code: `staleReason` in `core/rules/leaks.ts`; the libraries check every leak's
      sheet when they are built.
    - A stale sheet is not used: the leak reads "not rated yet: <name> (its beta kit changed since it was read (…))
      not read yet" wherever it appears. No score comes from old text.
    - Tests: released characters stay word for word (a change still fails CI). A stale leak doesn't fail the build:
      its sheet test shows as skipped with "re-read: …". SCHEDULER lists stale leak sheets in its finding / PR
      summary, and LOGIC-CORE re-reads them.
    - Today the only leak with a sheet is Nihilux (Aeon ★ Aha), and it matches: no score changes.

42. **An Aha Instant is its own event, not any extra turn (MANAGER, 2026-12-23).** Before, one "extra turn" event
    stood for both, so Ellen giving Astra Yao an extra turn could chain to Sparxie's E1/E2 ("When Aha Instant
    ends"), which is not real.
    - **aha-instant**: the kit gives Aha a turn. Aha's turn is the Aha Instant: the Elation Skills are used in it
      (Aeon ★ Aha: "Always gets used at the end of Aha Instant"). Today: Yao Guang's Ultimate ("Aha immediately gains
      1 extra turn") and Aeon ★ Aha's E6 ("Aha's action advances by 100%").
    - **extra-turn**: the kit gives another ally an extra turn. Today: Ellen (Astra Yao, with "Zoned In on Zero"),
      Pearl (the "Aesthetic Archetype" with 4 Elation characters), Himeko • Nova (Trailblaze Companions; its condition
      can't be checked, so it is never on).
    - Lines that name the Aha Instant react to aha-instant only: Sparxie's E1 and E2, and the Light Cone Sneering.
      No line reacts to extra-turn today; one that does takes only another ally's extra turn.
    - A new line that gives a turn without saying whose isn't given either event: it stays "not read yet" until read.
    - Test: Sparxie + Ellen + Astra Yao (E2) has no chain from Ellen; Sparxie + Yao Guang keeps its chain.
