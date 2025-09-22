import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { bikeProducts } from "./constans";
import { IProductList } from '../models/IProductList';

const initialState: IProductList  = {
    products: bikeProducts,
}

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        FilterByStock (state, action) {
            state.products = bikeProducts.filter((product) =>
             product.inStock !== action.payload);
            // return {...state, products: filteredArray};          
        },
        FilterByType (state, action) {
            state.products = bikeProducts.filter((product) => {
               return product.type.includes(action.payload)
            })            
        },
        FilterByBrand (state, action) {
            state.products = bikeProducts.filter((product) => {
                return product.brand.includes(action.payload)
            })
        },
        FilterByFrameSize (state, action) {
            state.products = bikeProducts.filter((product) => {
                return product.specifications.frameSize.includes(action.payload)
            })
        },
        SortByHighPrice (state) {
            state.products =[...state.products].sort((a, b) => a.price - b.price)
        },
        SortByLowPrice (state) {
            state.products =[...state.products].sort((a, b) => b.price - a.price)
        },
        SortByRating (state) {
            state.products =[...state.products].sort((a, b) => b.rating - a.rating)
        },
        FilterByPrice (state, action) {
            state.products = bikeProducts.filter((product) => {
                console.log(action.payload);              
                return product.price >= action.payload.min && product.price <= action.payload.max
            })
        }
    }
        })

export default productsSlice.reducer;
export const { FilterByStock, FilterByType, FilterByBrand, FilterByFrameSize, SortByHighPrice, SortByLowPrice, SortByRating, FilterByPrice } = productsSlice.actions;
