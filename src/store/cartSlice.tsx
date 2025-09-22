import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ICartProduct } from "../models/ICartProduct";

const initialState: ICartProduct[] = [];

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addProduct: (state, action: PayloadAction<ICartProduct>) => {
            const existingProduct = state.find(product => product.id === action.payload.id);
            if (existingProduct) {
                existingProduct.quantity +=1
            } else {
                state.push({...action.payload, quantity: 1});
            }  
        },
        removeProduct: (state, action: PayloadAction<string>) => {
            return state.filter(product => product.name !== action.payload);
        },
        incrementProduct: (state, action: PayloadAction<string>) => {
            const product = state.find(product => product.name === action.payload);
            if (product) {
                product.quantity +=1;
            }
        },
        decrementProduct: (state, action: PayloadAction<string>) => {
            const product = state.find(product => product.name === action.payload);
            if (product && product.quantity > 1) {
                product.quantity -=1;
            }
        },
        clearCart: (state) => {
            return [];
        }
    }
})

export default cartSlice.reducer
export const {addProduct, removeProduct, incrementProduct, decrementProduct, clearCart} = cartSlice.actions