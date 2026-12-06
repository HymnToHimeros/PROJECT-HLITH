# 2026-12-06 · SCHEDULER · ZZZ kit import: bracketed formulas, empty beta text

- Three timer refreshes in a row (5 Dec 13:18, 21:53, 6 Dec 03:14) went red:
  the ZZZ kit import stopped on Secilia's 3.5 beta formula "(1-0.5)*2", so
  the new 3.5 agent Hugie (1691) had no profile or kit and two tests failed.
  The safeguards worked: each run named the failed step, nothing merged,
  and each timer run retried it.
- Fixed values in kit formulas now go through a small parser for numbers,
  + - * / and brackets (scripts/kits/formula.ts, never eval; tested in
  tests/kitFormula.test.ts). Anything else still stops the import.
- A beta piece with empty text (Hugie's Mindscape 6) now reads "[no text in
  the game files yet]" with a warning.
- Data re-imported: Secilia and Hugie as leaks ("No name yet" in the list),
  with beta kits from build 3.5.1.
