import { AppRoot } from '@telegram-apps/telegram-ui';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { Products } from './pages/Product/Product';
import { ShopInfo } from './pages/ShopInfo/Shop';
import { Categories } from './pages/Categories/Categories'
import '@telegram-apps/telegram-ui/dist/styles.css';
import {
  BrowserRouter,
    Route,
    Routes,
  } from 'react-router-dom';
import OrderManagement from './pages/Order/Order';
import './App.css'
import SplashScreen from './pages/SplashScreen/SplashScreen';
import { CreateShop } from './pages/CreateShop/CreateShop';

// Need to Change Browser Router into Telegram Router

export const App = () => {
  
  return (
    <AppRoot>
      <BrowserRouter> 
      <Routes>
          <Route path='/' element={<SplashScreen/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/shop' element={<ShopInfo/>}/>
          <Route path='/categories' element={<Categories/>}/>
          <Route path='/orders' element={<OrderManagement/>}/>
          <Route path='/createshop' element={<CreateShop/>}/>
          <Route path='*' element={<div>404 Not Found</div>}/>
        </Routes>
      </BrowserRouter>
    </AppRoot>
  );

}