# 2026-11-29 · SCHEDULER · Two betas ahead: 3.4 agents stay "not out yet"

- The 28 Nov 16:52 refresh imported fine (all imports succeeded) but its
  check went red (4 tests), so it waited for review: nothing was lost.
- Cause: the ZZZ 3.5 beta appeared while 3.3 is still live. nanoka's "new"
  list then names only 3.5's Secilia, so Sunbringer, Kafka and Robin (3.4,
  not out yet) lost their leak mark. The schedule import only gives a
  release date to characters marked as leaks, so they ended with no date
  (= "out") and the kit imports dropped them.
- Fix: the character and kit imports (ZZZ and HSR) now treat every character
  the newest build has and the live files don't as not out yet. The three
  are announced again with their banner dates (2 Dec / 1 Jan), and their
  beta kits are back; Secilia (1671) is a leak with her 3.5 beta kit.
- Tests: notLiveIds in tests/leaksInTeams.test.ts; the ZZZ kit test no
  longer hard-codes the 3.4 three.
- Review fix (MANAGER): Secilia's name came through as the raw text key
  "Avatar_Female_Size03_Secilia". import-nanoka.ts now runs every character
  name through shownName() (T39), so she reads "No name yet" until the files
  carry her name; nothing is taken from leaks. Test:
  tests/characterNames.test.ts (no ZZZ or HSR name is a raw key).
