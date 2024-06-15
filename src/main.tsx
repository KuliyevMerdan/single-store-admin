import React from 'react'
import ReactDOM from 'react-dom/client'
import {App} from './App.tsx'
import './index.css'
import { AppRoot } from '@telegram-apps/telegram-ui';
import '@telegram-apps/telegram-ui/dist/styles.css';
import { setBackgroundAsSecondary } from './helper/setBackgroundAsSecondary';
import { SDKProvider } from '@tma.js/sdk-react';

setBackgroundAsSecondary();
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <SDKProvider acceptCustomStyles debug>
      <AppRoot style={{background: 'var(--tgui--secondary_bg_color)'}}>
       <App/>
     </AppRoot>
    </SDKProvider>
  </React.StrictMode>,
)
