import {CartEmpty} from './components/CartEmpty';

import {CartList} from './components/CartList';
import {useCart} from '../../context/CartContext';


export const CartPage=()=>{
    
   const {cartList,total}=useCart();
   
const CartListLength=cartList.length;
return(
    <main>
        {CartListLength?<CartList cartList={cartList} total={total}/>:<CartEmpty/>}
    </main>
)

   
}