import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SupportedLanguage } from '../../contexts/LanguageContext';

interface LanguageState {
  currentLanguage: SupportedLanguage;
  isRTL: boolean;
  loading: boolean;
}

const initialState: LanguageState = {
  currentLanguage: 'en',
  isRTL: false,
  loading: false,
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.currentLanguage = action.payload;
      // Set RTL based on language
      const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
      state.isRTL = rtlLanguages.includes(action.payload);
    },
    
    setRTL: (state, action: PayloadAction<boolean>) => {
      state.isRTL = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setLanguage, setRTL, setLoading } = languageSlice.actions;
export default languageSlice.reducer;
