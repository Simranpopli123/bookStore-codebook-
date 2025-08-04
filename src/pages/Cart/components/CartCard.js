import {Rating} from '../../../components/Elements.js/Rating';
import {useCart} from '../../../context/CartContext';


export const CartCard = ({product}) => {
    const{removeFromCart}=useCart();
    const handleRemoveFromCart = (product) => {
        // TODO: Implement remove from cart functionality
        removeFromCart(product);

        console.log('Remove from cart:', product.id);
    };

    return (
        <div className="flex flex-col md:flex-row max-w-4xl m-auto p-2 border-b dark:border-slate-700 text-lg dark:text-slate-100">
            <div className="flex flex-col md:flex-row items-center">
                <img className="w-32 h-32 object-cover rounded-lg" src={product.image_local} alt={product.name} />
                <div className="md:ml-4 mt-4 md:mt-0">
                    <h3 className="text-xl font-semibold">{product.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">{product.overview}</p>
                    <div className="flex items-center mt-2">
                        <Rating rating={product.rating} />
                    </div>
                </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-between mt-4 md:mt-0 md:ml-auto">
                <div className="text-center md:text-right">
                    <p className="text-2xl font-bold text-blue-600">${product.price}</p>
                </div>
                <button 
                    onClick={() => handleRemoveFromCart(product)}
                    className="mt-2 md:ml-4 inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800"
                >
                    Remove <i className="text-lg bi bi-trash ml-1"></i>
                </button>
               
            </div>
        </div>
    );
};
