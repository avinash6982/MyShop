import { createRoot } from 'react-dom/client';
import App from './App.web';

// Use React 19's createRoot API
const container = document.getElementById('app-root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
} else {
  console.error('Root element not found');
}
