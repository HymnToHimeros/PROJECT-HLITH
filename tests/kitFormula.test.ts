import { describe, expect, it } from 'vitest';
import { fixedValue } from '../scripts/kits/formula.ts';

describe('fixed values in kit formulas (never eval)', () => {
  it('works out numbers with + - * / and brackets', () => {
    expect(fixedValue('(1-0.5)*2')).toBe(1); // Secilia, ZZZ 3.5 beta
    expect(fixedValue('0.3+0.2*2')).toBeCloseTo(0.7);
    expect(fixedValue('-0.5*(2+2)')).toBe(-2);
    expect(fixedValue('6/4')).toBe(1.5);
  });

  it('gives undefined for anything that is not a plain number expression', () => {
    expect(fixedValue('1+AvatarSkillLevel(2)*0.5')).toBeUndefined();
    expect(fixedValue('(1-0.5')).toBeUndefined();
    expect(fixedValue('1/0')).toBeUndefined();
    expect(fixedValue('alert(1)')).toBeUndefined();
    expect(fixedValue('')).toBeUndefined();
  });
});
