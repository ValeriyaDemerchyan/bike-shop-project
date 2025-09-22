import { useSelector } from "react-redux";
import { ICartProduct } from "../models/ICartProduct";
import { CartItem } from "./CartItem";
import { RootState } from "../store";

const CartList: React.FC = () => {
    const cartProducts = useSelector((state: RootState) => state.cart);
  return (
    <div className="cartList">
      {cartProducts.map((cartProduct: ICartProduct) => (
        <CartItem key={cartProduct.id} product={cartProduct} />
      ))}
    </div>
  );
};

export default CartList