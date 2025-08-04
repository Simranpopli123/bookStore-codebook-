
import { ProductCard } from "../../components/Elements.js/ProductCard";
import { FilterBar } from "./components/FilterBar";
import { useState,useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useFilter } from "../../context/FilterContext.js";


export const ProductList=({title})=>{
    useEffect(()=>{
        document.title=title;
    },[title]);
    
   
    const {products,initialProductList} = useFilter();
  
    
    const [show,setShow]=useState(false);
    // const[products,setProducts]=useState([]);
    
    const search =useLocation().search;
    const query =new URLSearchParams(search).get('q');
   
    useEffect(()=>{
        const fetchProducts= async()=>{
            try {
                console.log('Fetching products from API...');
                const result = await fetch(`${process.env.REACT_APP_HOST}/products?name_like=${query?query:""}`);
                console.log('API response status:', result.status);
                if (!result.ok) {
                    throw new Error(`HTTP error! status: ${result.status}`);
                }
                const data = await result.json();
                console.log('API data received:', data);
                console.log('Calling initialProductList with:', data);
                initialProductList(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        }
        fetchProducts();
    },[query, initialProductList]);
    
    return(
        <main>
        <section className="my-20">
            <div className="my-5 flex justify-between">
                <span className="text-2xl font-semibold dark:text slate-100 mb-5 underline">All eBooks({products?.length || 0})</span>
                <button onClick={()=>setShow(!show)} id="dropdownMenuIconButton" data-dropdown-toggle="dropdownDots" className="inline-flex items-center p-2 text-sm font-medium text-center text-gray-500 rounded-lg hover:text-gray-900 focus:ring-4 focus:outline-none focus:ring-gray-500 dark:text-gray-400 dark:hover:text-white dark:focus:ring-gray-600" type="button">
                    <span className="sr-only">Open dropdown</span>
                    <svg className="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 7a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 11a1 1 0 110-2h12a1 1 0 110 2H4z" clipRule="evenodd"></path>
                    </svg>
                </button>
            </div>
           
       
       <div className="flex flex-wrap justify-center lg:flex-row mt-10 gap-10">
             {products?.map(product=>{
         return <ProductCard key={product.id} product={product}/>
       })}
       
       
        </div>
        </section>
        <FilterBar show={show} setShow={setShow}/>
        
        </main>
    )
}