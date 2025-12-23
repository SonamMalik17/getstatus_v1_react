import type { FC } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Router from './router';
import './i18n/config'; // Initialize i18n
import './index.css';

const App: FC = () => {
  return (
    <Provider store={store}>
      <Router />
    </Provider>
  );
};

export default App;
