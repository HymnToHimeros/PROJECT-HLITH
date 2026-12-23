# 2026-12-23 · SCHEDULER · HSR 4.8 release day

Done:
- HSR 4.8 is live (version, banners, events from the official notice; refresh run 51313395663, standing PR #285).
- Ellen (1514) and Astra Yao (1515) came out. They were leaks, so the kit import stopped reading them and their kit text was dropped. Fix: both are now in the import's groups (Destruction, Harmony), and the import also reads again every character it already holds a kit for, so a leak that comes out never loses its kit.
- Their recommended builds and teams are read again from the live files (no longer "beta").
- Aeon ★ Aha: the game renamed her skill type "Talent" to "Aeonic Authority" (same text). The cheat sheet piece id in kitcheck/sheet/groupI.ts follows the new id.

Not in this step: the ZZZ 3.5 beta W-Engine changes (builds import) wait for their own refresh.
