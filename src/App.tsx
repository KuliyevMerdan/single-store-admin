import { AppRoot } from '@telegram-apps/telegram-ui';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Products } from './pages/Product/Product';
import { ShopInfo } from './pages/ShopInfo/Shop';
import { Categories } from './pages/Categories/Categories';
import '@telegram-apps/telegram-ui/dist/styles.css';
import {
  BrowserRouter,
    Route,
    Routes,
  } from 'react-router-dom';

// Need to Change Browser Router into Telegram Router

export const App = () => {
  
  return (
    <AppRoot style={{background: 'var(--tgui--secondary_bg_color)'}}>
      <BrowserRouter> 
      <Routes>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/shop' element={<ShopInfo/>}/>
          <Route path='/categories' element={<Categories/>}/>
          <Route path='*' element={<div>404 Not Found</div>}/>
        </Routes>
      </BrowserRouter>
    </AppRoot>
  );

}

// import { useIntegration } from '@tma.js/react-router-integration';
// import {
//   bindMiniAppCSSVars,
//   bindThemeParamsCSSVars,
//   bindViewportCSSVars,
//   initNavigator, useLaunchParams,
//   useMiniApp,
//   useThemeParams,
//   useViewport,
// } from '@tma.js/sdk-react';

// import { type FC, useEffect, useMemo } from 'react';
// import {
//   Navigate,
//   Route,
//   Router,
//   Routes,
// } from 'react-router-dom';


// import { AppRoot } from '@telegram-apps/telegram-ui';
// import { Dashboard } from './pages/Dashboard/Dashboard';
// import '@telegram-apps/telegram-ui/dist/styles.css';


// export const App: FC = () => {
//   const lp = useLaunchParams();
//   const miniApp = useMiniApp();
//   const themeParams = useThemeParams();
//   const viewport = useViewport();

//   useEffect(() => {
//     return bindMiniAppCSSVars(miniApp, themeParams);
//   }, [miniApp, themeParams]);

//   useEffect(() => {
//     return bindThemeParamsCSSVars(themeParams);
//   }, [themeParams]);

//   useEffect(() => {
//     return viewport && bindViewportCSSVars(viewport);
//   }, [viewport]);

//   // Create new application navigator and attach it to the browser history, so it could modify
//   // it and listen to its changes.
//   const navigator = useMemo(() => initNavigator('app-navigation-state'), []);
//   const [location, reactNavigator] = useIntegration(navigator);

//   // Don't forget to attach the navigator to allow it to control the BackButton state as well
//   // as browser history.
//   useEffect(() => {
//     navigator.attach();
//     return () => navigator.detach();
//   }, [navigator]);

//   return (
//     <AppRoot
//       appearance={miniApp.isDark ? 'dark' : 'light'}
//       platform={['macos', 'ios'].includes(lp.platform) ? 'ios' : 'base'}
//       >
//       <Router location={location} navigator={reactNavigator}>
//         <Routes>
//           <Route path='/' Component={Dashboard}/>
//           <Route path='*' element={<Navigate to='/'/>}/>
//         </Routes>
//       </Router>
//     </AppRoot>
//   );

// }