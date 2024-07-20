import { AppRoot } from '@telegram-apps/telegram-ui';
import '@telegram-apps/telegram-ui/dist/styles.css';
import {
  BrowserRouter,
    Route,
    Routes,
  } from 'react-router-dom';
  import { routes } from './routes/Routes';
import './App.css'


// Need to Change Browser Router into Telegram Router

export const App = () => {
  return (
    <AppRoot>
      <BrowserRouter> 
      <Routes>
      {routes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        </Routes>
      </BrowserRouter>
    </AppRoot>
  );

}