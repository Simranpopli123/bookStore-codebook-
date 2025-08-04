import {createContext,useContext} from 'react';
import {filterReducer} from '../reducers/FilterReducers.js';
import {useReducer} from 'react';
const filterInitialState={
    productList:[],
    onlyInStock:false,
    bestSellerOnly:false,
    soryBy:null,
    ratings:null,

}
export const FilterContext =createContext();
export const FilterProvider=({children})=>{
    const [state,dispatch]=useReducer(filterReducer,filterInitialState);
    function initialProductList(products)
    {
              dispatch({
                type:"PRODUCT_LIST",
                payload:products
              });
    }
    // Action dispatchers
    function bestSellerOnly(products)
    {
        const filteredProducts = state.bestSellerOnly ? products.filter(product => product.best_seller === true) : products
        dispatch({
           type: "BEST_SELLER_ONLY",
           payload: filteredProducts
        })
    }
    function onlyInStock(products)
    {
        const stockProducts = state.onlyInStock ? products.filter(product => product.in_stock === true) : products
        dispatch({
            type:"ONLY_IN_STOCK",
            payload: stockProducts
        })
    }
    
    // Pure filtering functions
    function filterBestSeller(products) {
        return state.bestSellerOnly ? products.filter(product => product.best_seller === true) : products
    }
    
    function filterInStock(products) {
        return state.onlyInStock ? products.filter(product => product.in_stock === true) : products
    }
    
    function sortProducts(products){
      if(state.sortBy==="lowtohigh")
      {
        return [...products].sort((a,b)=>a.price-b.price)
      }
      if(state.sortBy==="hightolow")
      {
        return [...products].sort((a,b)=>b.price-a.price)
      }
      return products
    }
    
    function filterByRating(products){
        if(state.ratings==="4STARSANDABOVE")
        {
            return products.filter(product=>product.rating>=4)
        }
        if(state.ratings==="3STARSANDABOVE")
        {
            return products.filter(product=>product.rating>=3)
        }
        if(state.ratings==="2STARSANDABOVE")
        {
            return products.filter(product=>product.rating>=2)
        }
        if(state.ratings==="1STARSANDABOVE")
        {
            return products.filter(product=>product.rating>=1)
        }
        return products
    }
    const filterProducts = state.productList ? sortProducts(filterByRating(filterInStock(filterBestSeller(state.productList)))) : []

    const value={
        state:state,
        dispatch,
        products:filterProducts,
        initialProductList,
        bestSellerOnly,
        onlyInStock
        
    }
    console.log('FilterContext - state.productList:', state.productList);
    console.log('FilterContext - filterProducts:', filterProducts);
    return(
        <FilterContext.Provider value={value}>
            {children}
        </FilterContext.Provider>
    )





}
export const useFilter=()=>{
    const context=useContext(FilterContext);
    return context;
}
