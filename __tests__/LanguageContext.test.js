import { SUPPORTED_LANGUAGES } from '../src/contexts/LanguageContext';

describe('LanguageContext', () => {
  describe('SUPPORTED_LANGUAGES', () => {
    it('should have supported languages defined', () => {
      expect(SUPPORTED_LANGUAGES).toBeDefined();
      expect(Array.isArray(SUPPORTED_LANGUAGES)).toBe(true);
      expect(SUPPORTED_LANGUAGES.length).toBeGreaterThan(0);
    });

    it('should have proper language structure', () => {
      SUPPORTED_LANGUAGES.forEach(language => {
        expect(language).toHaveProperty('code');
        expect(language).toHaveProperty('name');
        expect(language).toHaveProperty('nativeName');
        expect(language).toHaveProperty('flag');
        expect(language).toHaveProperty('isRTL');
        expect(typeof language.isRTL).toBe('boolean');
      });
    });

    it('should have Spanish language info', () => {
      const spanish = SUPPORTED_LANGUAGES.find(lang => lang.code === 'es');
      expect(spanish).toBeDefined();
      expect(spanish?.name).toBe('Spanish');
      expect(spanish?.nativeName).toBe('Español');
      expect(spanish?.isRTL).toBe(false);
    });

    it('should have Arabic language info with RTL', () => {
      const arabic = SUPPORTED_LANGUAGES.find(lang => lang.code === 'ar');
      expect(arabic).toBeDefined();
      expect(arabic?.name).toBe('Arabic');
      expect(arabic?.nativeName).toBe('العربية');
      expect(arabic?.isRTL).toBe(true);
    });

    it('should have Hebrew language info with RTL', () => {
      const hebrew = SUPPORTED_LANGUAGES.find(lang => lang.code === 'he');
      expect(hebrew).toBeDefined();
      expect(hebrew?.name).toBe('Hebrew');
      expect(hebrew?.nativeName).toBe('עברית');
      expect(hebrew?.isRTL).toBe(true);
    });

    it('should have Farsi language info with RTL', () => {
      const farsi = SUPPORTED_LANGUAGES.find(lang => lang.code === 'fa');
      expect(farsi).toBeDefined();
      expect(farsi?.name).toBe('Farsi');
      expect(farsi?.nativeName).toBe('فارسی');
      expect(farsi?.isRTL).toBe(true);
    });

    it('should have Urdu language info with RTL', () => {
      const urdu = SUPPORTED_LANGUAGES.find(lang => lang.code === 'ur');
      expect(urdu).toBeDefined();
      expect(urdu?.name).toBe('Urdu');
      expect(urdu?.nativeName).toBe('اردو');
      expect(urdu?.isRTL).toBe(true);
    });

    it('should have French language info without RTL', () => {
      const french = SUPPORTED_LANGUAGES.find(lang => lang.code === 'fr');
      expect(french).toBeDefined();
      expect(french?.name).toBe('French');
      expect(french?.nativeName).toBe('Français');
      expect(french?.isRTL).toBe(false);
    });

    it('should have correct RTL languages', () => {
      const rtlLanguages = SUPPORTED_LANGUAGES.filter(lang => lang.isRTL);
      const ltrLanguages = SUPPORTED_LANGUAGES.filter(lang => !lang.isRTL);
      
      expect(rtlLanguages.length).toBe(4); // ar, he, fa, ur
      expect(ltrLanguages.length).toBe(3); // en, es, fr
      
      const rtlCodes = rtlLanguages.map(lang => lang.code);
      expect(rtlCodes).toContain('ar');
      expect(rtlCodes).toContain('he');
      expect(rtlCodes).toContain('fa');
      expect(rtlCodes).toContain('ur');
      
      const ltrCodes = ltrLanguages.map(lang => lang.code);
      expect(ltrCodes).toContain('en');
      expect(ltrCodes).toContain('es');
      expect(ltrCodes).toContain('fr');
    });
  });
});
