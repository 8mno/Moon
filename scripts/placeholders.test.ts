import { describe, expect, it } from 'vitest';
import { findPlaceholders } from './placeholders.ts';

describe('findPlaceholders', () => {
  it('returns dotted paths of TODO strings, including inside arrays', () => {
    const value = { a: 'TODO: x', b: { c: 'fine' }, d: ['ok', 'TODO: y'] };
    expect(findPlaceholders(value)).toEqual(['a', 'd.1']);
  });

  it('returns nothing when everything is filled in', () => {
    expect(findPlaceholders({ a: 'x', b: [1, null] })).toEqual([]);
  });
});
