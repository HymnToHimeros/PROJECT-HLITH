# 2026-12-02 · SCHEDULER · ZZZ 3.4 release day

- The 1 Dec 16:01 refresh stopped in the HSR kit import: Ellen's beta
  Eidolon 2 text names number #3, but her files hold two numbers. The new
  safeguards worked (named error, nothing merged). For a character not out
  yet, the HSR kit import now shows such a number as "[number not in the
  game files yet]" with a warning; for a released character it still stops.
- ZZZ 3.4 came out on 2 Dec (live files are now 3.4). The ZZZ kit import now
  reads every agent the files have, grouped or not: Sunbringer and Robin are
  out before they are in a sheet group, and Kafka (in the 3.4 files, out
  1 Jan) is read from the live files. Data re-imported: characters, kits,
  builds, weapons (ZZZ and HSR).
- The 3.4 live text changed many released agents' and W-Engines' kit text,
  so the ZZZ sheets need LOGIC-CORE's re-read (44 sheet tests, 2 weapon
  tests, 1 builds test); that goes on this branch.
- The 3.5 beta W-Engines (Perfect Audience, Lost Pearl of the Ocean's Heart) have no picture on nanoka yet: weapons.json now marks W-Engines that are only in the beta files with beta: true, and the builds test lets those lack a picture (live ones still need one).
