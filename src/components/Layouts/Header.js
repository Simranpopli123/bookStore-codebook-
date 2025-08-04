import {Link} from 'react-router-dom';
import Logo from '../../assets/logo.png';
import {useState,useEffect} from 'react';
import {Search} from '../Sections/Search';
import {DropdownLoggedIn} from '../Elements.js/DropdownLoggedIn';
import {DropdownLoggedOut} from '../Elements.js/DropdownLoggedOut';
import {useNavigate} from 'react-router-dom'
import {useCart} from '../../context/CartContext';




export const Header=()=>{
    const{cartList}=useCart();
    const navigate=useNavigate();
    const token =window.sessionStorage.getItem('token');
    const [darkMode,setDarkMode]=useState(JSON.parse(localStorage.getItem('darkMode'))||false);
    const [showSearch,setShowSearch]=useState(false);
    const[dropdown,setDropdown]=useState(false);
    console.log(dropdown);
    
    useEffect(( )=>{
        localStorage.setItem('darkMode',darkMode);
        if(darkMode){
            document.documentElement.classList.add('dark');
        }else{
            document.documentElement.classList.remove('dark');
        }
    },[darkMode]);
    return(
        <header>
      
        

<nav className="bg-white border-gray-200 dark:bg-gray-900">
    <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
        <Link to="https://flowbite.com" className="flex items-center space-x-3 rtl:space-x-reverse">
            <img src={Logo} className="h-8" alt="CodeBook Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">CodeBook</span>
        </Link>
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <Link to="tel:5541251234" className="text-sm  text-gray-500 dark:text-white hover:underline"></Link>
            <Link to="#" className="text-sm  text-blue-600 dark:text-blue-500 hover:underline"></Link>
        </div>
        <div className="flex items-center">
     <span onClick={(()=>setDarkMode(!darkMode))} className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-gear-wide-connected"></span>
     <span onClick={()=>setShowSearch(!showSearch)} className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-search"></span>
     <span onClick={()=>navigate('/cart')} className=" cursor-pointer text-xl text-gray-700 dark:text-white mr-5 text-2xl bi bi-cart-fill relative">
     <span className="text-white text-sm absolute -top-1 left-2.5 bg-rose-500 px-1 rounded-full ">{cartList.length} </span>
     </span>
     <div className="relative">
         <span onClick={(()=>setDropdown(!dropdown))} className="cursor-pointer text-xl text-gray-700 dark:text-white mr-5 bi bi-person-circle"></span>
         {dropdown && (token? <DropdownLoggedIn setDropdown={setDropdown}/>: <DropdownLoggedOut setDropdown={setDropdown}/>)}
     </div>
</div>  
    </div>
    
</nav>
{showSearch && <Search setShowSearch={setShowSearch}/>}


        </header>

    )
}