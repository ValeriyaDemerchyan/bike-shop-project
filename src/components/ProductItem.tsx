import React from "react";
import { IProduct } from "../models/IProduct";
import { useDispatch } from "react-redux";
// import { useSelector } from "react-redux";
import { addProduct } from "../store/cartSlice";
import { ICartProduct } from "../models/ICartProduct";


const ProductItem: React.FC<{ product: IProduct}> =({ product }) => {
    const dispatch = useDispatch();
    const handleAddToCart = () => {
        const cartProduct: ICartProduct = {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
        }
        dispatch(addProduct(cartProduct))
    }
    return (
        <div className="card">
            <img className='card__image'  src={product.image} alt={product.name} />
            <div className="card__description">
            <h2>{product.name}</h2>
            <span>{product.price} руб</span>
            <p>{product.description}</p>
            <button onClick={handleAddToCart}>Добавить в корзину</button>
            </div>
        </div>
    );
};

export default ProductItem