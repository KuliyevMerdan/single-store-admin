import { Categories } from "../pages/Categories/Categories";
import { CreateShop } from "../pages/CreateShop/CreateShop";
import { Dashboard } from "../pages/Dashboard/Dashboard";
import OrderManagement from "../pages/Order/Order";
import Products from "../pages/Product/Product";
import { ShopInfo } from "../pages/ShopInfo/Shop";
import { Location } from "../pages/ShopInfo/shopPages/Location";
import SplashScreen from "../pages/SplashScreen/SplashScreen";
import { Number } from "../pages/ShopInfo/shopPages/Number";
import { UserName } from "../pages/ShopInfo/shopPages/UserName";
import { AddCategory } from "../pages/Categories/categoryPages/AddCategory";
import { EditCategory } from "../pages/Categories/categoryPages/EditCategory";
import { ProductEdit } from "../pages/Product/productPages/ProductEdit";
import { ProductAdd } from "../pages/Product/productPages/ProductAdd";
import { CategorySelectForProduct } from "../pages/Product/productPages/CategorySelectForProduct";
import { ProductByCategory } from "../pages/Product/productPages/ProductsByCategory";
import { AnalyticsPage } from "../pages/Analytics/Analytics";

export const routes = [
    {path: '/' ,element: <SplashScreen/>},
    {path: '/dashboard' ,element: <Dashboard/>},
    {path: '/products' ,element: <Products/>},
    {path: '/categoryselect/:categoryId', element: <CategorySelectForProduct/>},
    {path: '/shop' ,element: <ShopInfo/>},
    {path: '/categories' ,element: <Categories/>},
    {path: '/orders' ,element: <OrderManagement/>},
    {path: '/createshop' ,element: <CreateShop/>},
    {path: '/number', element: <Number/>},
    {path: '/username', element: <UserName/>},
    {path: '/location', element: <Location/>},
    {path: '/addcategory', element: <AddCategory/>},
    {path: '/editcategory/:id', element: <EditCategory/>},
    {path: '/editproduct/:id', element: <ProductEdit/>},
    {path: '/addproduct', element: <ProductAdd/>},
    {path: '/productsbycategory/:categoryId', element: <ProductByCategory/>},
    {path: '/analytics', element: <AnalyticsPage/>},
]