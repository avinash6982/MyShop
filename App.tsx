import './src/i18n';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SafeAreaView } from 'react-native-safe-area-context';

function App() {
  console.log('App component rendering...');
  
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Provider store={store}>
        <LanguageProvider>
          <ThemeProvider>
            <AppNavigator />
          </ThemeProvider>
        </LanguageProvider>
      </Provider>
    </SafeAreaView>
  );
}

export default App;
