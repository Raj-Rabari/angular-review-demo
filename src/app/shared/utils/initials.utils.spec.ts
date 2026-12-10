import { initials } from './initials.utils';

describe('initials', () => {
  it('uses the first letter of the first two names', () => {
    expect(initials('Grace Brewster Hopper')).toBe('GB');
  });

  it('ignores extra whitespace', () => {
    expect(initials('  ada   lovelace ')).toBe('AL');
  });
});
