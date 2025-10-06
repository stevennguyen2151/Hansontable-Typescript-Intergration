import React from 'react';
import { createRoot } from 'react-dom/client';
import 'handsontable/dist/handsontable.min.css';
import '@handsontable/pikaday/css/pikaday.css';
import './styles.css';

import HandsOnTableComponent from './HandsOnTableComponent';

const App: React.FC = () => {
  return (
    <div>
      <HandsOnTableComponent />
    </div>
  );
};

const rootElement = document.getElementById('root');
createRoot(rootElement as HTMLElement).render(<App />);
