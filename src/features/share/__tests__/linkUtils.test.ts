import { buildMealLink, parseMealLink } from '../linkUtils';

describe('buildMealLink', () => {
  it('builds a custom scheme rasa:// link', () => {
    expect(buildMealLink('52772', 'rasa://')).toBe('rasa://meal/52772');
  });

  it('builds an Expo Go link without duplicate slashes', () => {
    expect(buildMealLink('52772', 'exp://192.168.1.5:8081/--/')).toBe(
      'exp://192.168.1.5:8081/--/meal/52772',
    );
  });
});

describe('parseMealLink', () => {
  it('parses a valid rasa:// meal link', () => {
    expect(parseMealLink('rasa://meal/52772')).toBe('52772');
  });

  it('parses a valid Expo Go meal link', () => {
    expect(parseMealLink('exp://192.168.1.5:8081/--/meal/52772')).toBe('52772');
  });

  it('handles trailing slashes and extra query parameters', () => {
    expect(parseMealLink('rasa://meal/52772/?source=share&utm_medium=chat')).toBe('52772');
    expect(parseMealLink('exp://192.168.1.5:8081/--/meal/52874/?ref=notes')).toBe('52874');
  });

  it('returns null for an invalid scheme or unrelated URL', () => {
    expect(parseMealLink('https://example.com/meal/52772')).toBeNull();
    expect(parseMealLink('rasa://profile')).toBeNull();
    expect(parseMealLink(null)).toBeNull();
  });

  it('returns null when meal id is missing', () => {
    expect(parseMealLink('rasa://meal/')).toBeNull();
    expect(parseMealLink('exp://192.168.1.5:8081/--/meal/')).toBeNull();
  });

  it('handles non-numeric ids safely without throwing', () => {
    expect(parseMealLink('rasa://meal/invalid-id')).toBe('invalid-id');
  });
});
