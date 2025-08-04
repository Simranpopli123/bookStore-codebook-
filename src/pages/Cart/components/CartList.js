import {CartCard} from './CartCard';
import {useState} from 'react';
import {Checkout} from './Checkout';
export const CartList=({cartList,total})=>{
    const cartlist=cartList;
     const totalAmount=total;

    const[showCheckout,setShowCheckout]=useState(false);
    console.log(showCheckout);
   
    

   
    return(
      <>
      <section>
        <p className="text-2xl text-center font-semibold dark:text-salte-100 my-10 underline underline-offset-8">My Cart({cartList.length})</p>
      </section>
      <section>
       {cartlist.map((product)=><CartCard key={product.id} product={product}/>)}

      </section>
      <section className="max-w-4xl m-auto">
        <div className="flex flex-col p-2 border-b dark:border-slate-700 text -lg dark:text-slate-100">
            <p className="flex-justify-between my-2">
                <span className="font-semibold">Total Amount:</span>
                <span >{totalAmount}</span>
            </p>
        </div>
        <div className="text-right my-5">
            <button onClick={()=>{setShowCheckout(true)}} type="button" className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg text-lg px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none">
                <span>Place Order</span>
                <i className="ml-2 bi bi-arrow-right"></i>
                </button>
        </div>
      </section>
      {showCheckout && <Checkout total={totalAmount}/>}
      </>
    )
}