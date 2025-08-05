import {ProductCard} from '../../../components/Elements.js/ProductCard';
import { useState,useEffect } from 'react';
export const FeaturedProducts=()=>{
    const[featuredProducts,setFeaturedProducts]=useState([]);
    useEffect(()=>{
        const fetchFeaturedProducts=async()=>{
            console.log('REACT_APP_HOST:', process.env.REACT_APP_HOST);
            const apiUrl = process.env.REACT_APP_HOST || 'http://localhost:8000';
            console.log('Final API URL:', apiUrl);
            const result =await fetch(`${apiUrl}/featured_products`);
            const data =await result.json();
            setFeaturedProducts(data);
        }
        fetchFeaturedProducts();
    },[]);
    return(
        <section className="my-20">
            <h1 className="text-2xl text-center font-semibold dark:text slate-100 mb-5 underline    ">Featured eBooks</h1>
       
       <div className="flex flex-wrap justify-center lg:flex-row">
       {featuredProducts.map(product=>{
        return <ProductCard key={product.id} product={product}/>
       })}
       
       
       
        </div>
        </section>

    )
}