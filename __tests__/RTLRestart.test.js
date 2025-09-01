import { isRestartRequired } from '../src/utils/restart';

describe('Restart Utility', () => {
  describe('isRestartRequired', () => {
    it('should return true when layout direction changes', () => {
      expect(isRestartRequired(false, true)).toBe(true);  // LTR to RTL
      expect(isRestartRequired(true, false)).toBe(true);  // RTL to LTR
    });

    it('should return false when layout direction stays the same', () => {
      expect(isRestartRequired(false, false)).toBe(false); // LTR to LTR
      expect(isRestartRequired(true, true)).toBe(false);   // RTL to RTL
    });
  });
});
