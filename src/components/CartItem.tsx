import { ICartProduct } from "../models/ICartProduct";
import { useDispatch } from "react-redux";
import { removeProduct, incrementProduct, decrementProduct } from "../store/cartSlice";

export const CartItem: React.FC<{ product: ICartProduct}> =({ product }) => {
        const dispatch = useDispatch();
        const handleRemoveFromCart = () => {
            dispatch(removeProduct(product.name))
        }

        const handleIncrementQuantity = () => {
            dispatch(incrementProduct(product.name));
        }

        const handleDecrementQuantity = () => {
            dispatch(decrementProduct(product.name));
        }
    
    return (
        <div className="cartItem">
            <h2>{product.name}</h2>
            <span>{product.price * product.quantity} руб</span>
            <button onClick={handleDecrementQuantity}>-</button>
            <span>{product.quantity}</span>
            <button onClick={handleIncrementQuantity}>+</button>
            <button onClick={handleRemoveFromCart} >x</button>
            </div>
    );
};