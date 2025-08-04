import {Routes,Route} from 'react-router-dom';
import {HomePage} from '../pages';
import {ProductDetails} from '../pages/productDetails';

import {ProductList} from '../pages/Products/ProductList';
import {Login} from '../pages/Login';
import {Register} from '../pages/Register';
import {CartPage} from '../pages/Cart/CartPage';
import {ProtectedRoutes} from './ProtectedRoutes';
import {OrderSummary} from '../pages/Order/OrderSummary';
import {DashboardPage} from '../pages/DashBoard/DashboardPage';













export const AllRoutes=()=>{
   
    return(
       

        <Routes>
            <Route path ="/" element={<HomePage title="Home"/>}></Route>
            <Route path='/products' element={<ProductList title="Products"/>}></Route>
            <Route path='/products/:id' element={<ProductDetails title="Product Details"/>}></Route>
            <Route path='/login' element={<Login title="Login"/>}></Route>
            <Route path='/register' element={<Register title="Register"/>}></Route>
                <Route path='/cart' element={<ProtectedRoutes><CartPage title="Cart"/></ProtectedRoutes>}></Route>
                <Route path='/order-summary' element={<ProtectedRoutes><OrderSummary title="Orders"/></ProtectedRoutes>}></Route>
                <Route path='/dashboard' element={<ProtectedRoutes><DashboardPage title="Dashboard"/></ProtectedRoutes>}></Route>
        </Routes>

    )
}