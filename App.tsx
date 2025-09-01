import './src/i18n';
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './src/store';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ReduxInitializer } from './src/components/ReduxInitializer';

function App() {
  console.log('App component rendering...');

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={['bottom', 'top']} style={{ flex: 1 }}>
        <Provider store={store}>
          <ReduxInitializer />
          <LanguageProvider>
            <ThemeProvider>
              <AppNavigator />
            </ThemeProvider>
          </LanguageProvider>
        </Provider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
