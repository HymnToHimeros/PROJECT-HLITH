/** Shared by the kit importers: fixed values in game formulas. */

/**
 * The value of an expression made only of numbers, + - * / and brackets; undefined for anything else
 * (a skill level, a name). A small parser, never eval. Tested in tests/kitFormula.test.ts.
 */
export function fixedValue(expr: string): number | undefined {
  const src = expr.replace(/\s+/g, '');
  if (!/^[0-9.+\-*/()]+$/.test(src)) return undefined;
  let i = 0;
  const peek = () => src[i];
  const number = (): number | undefined => {
    const m = /^[0-9]+(\.[0-9]+)?|^\.[0-9]+/.exec(src.slice(i));
    if (!m) return undefined;
    i += m[0].length;
    return Number(m[0]);
  };
  const factor = (): number | undefined => {
    if (peek() === '-') {
      i++;
      const v = factor();
      return v === undefined ? undefined : -v;
    }
    if (peek() === '(') {
      i++;
      const v = sum();
      if (v === undefined || peek() !== ')') return undefined;
      i++;
      return v;
    }
    return number();
  };
  const product = (): number | undefined => {
    let v = factor();
    while (v !== undefined && (peek() === '*' || peek() === '/')) {
      const op = src[i++];
      const r = factor();
      if (r === undefined || (op === '/' && r === 0)) return undefined;
      v = op === '*' ? v * r : v / r;
    }
    return v;
  };
  const sum = (): number | undefined => {
    let v = product();
    while (v !== undefined && (peek() === '+' || peek() === '-')) {
      const op = src[i++];
      const r = product();
      if (r === undefined) return undefined;
      v = op === '+' ? v + r : v - r;
    }
    return v;
  };
  const v = sum();
  return v !== undefined && i === src.length && Number.isFinite(v) ? v : undefined;
}
