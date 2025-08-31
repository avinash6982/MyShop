import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Theme } from '../../styles/theme';

interface ThemeState {
  isDark: boolean;
  loading: boolean;
}

const initialState: ThemeState = {
  isDark: false,
  loading: false,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.isDark = action.payload === 'dark';
    },
    
    toggleTheme: (state) => {
      state.isDark = !state.isDark;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setTheme, toggleTheme, setLoading } = themeSlice.actions;
export default themeSlice.reducer;
