import * as v from '../validation';

test('expose des fonctions de validation', () => {
  expect(typeof v).toBe('object');
  for (const fn of Object.values(v)) {
    if (typeof fn === 'function') {
      expect(() => fn('test')).not.toThrow();
    }
  }
});
