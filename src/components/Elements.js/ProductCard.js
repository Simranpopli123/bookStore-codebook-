import {Link} from 'react-router-dom';
import {Rating} from './Rating';
import {useCart} from '../../context/CartContext';
import {useState} from 'react';
export const ProductCard=({product})=>{
 const in_stock=product.in_stock;
 
    const[isInCart,setIsInCart]=useState(false);
    const {best_seller} = product;
    const{addToCart,removeFromCart}=useCart();
   
  
    return(
        
        

<div className="relative max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <Link to={`/products/${product.id}`}>
    {   best_seller && <span className="absolute top-4 left-2 px-2 bg-orange-500 bg-opacity-90 text-white rounded">Best Seller</span>}

        <img className="rounded-t-lg w-full h-64" src={product.image_local} alt="" />
    </Link>
    <div className="p-5">
        <Link to={`/products/${product.id}`}>
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{product.name}</h5>
        </Link>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">{product.overview}</p>
        <div className="flex items-center my-2">

          <Rating rating={product.rating}/>
            
        </div>
        <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">${product.price}</span>
            {!isInCart && <button onClick={()=>addToCart(product)|setIsInCart(true)} className={`inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 ${in_stock ? "" : "cursor-not-allowed"}`} disabled={ in_stock ? "" : "disabled" }>
                Add to Cart <i className="text-lg bi bi-plus-lg"></i>
            </button>}

           {isInCart && <button onClick={()=>removeFromCart(product)|setIsInCart(false)} className={`inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800 ${in_stock ? "" : "cursor-not-allowed"}`} disabled={ in_stock ? "" : "disabled" }>
                Remove from Cart <i className="text-lg bi bi-trash"></i>
            </button>
}
           
        </div>
        

       
    </div>
</div>

    )
}