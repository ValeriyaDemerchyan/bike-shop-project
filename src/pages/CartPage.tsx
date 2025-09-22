import React, { useState } from "react";
import CartList from "../components/CartList";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { Link } from "react-router-dom";

export function CartPage () {
    const [promocode, setPromocode] = useState('');
    const [discount, setDiscount] = useState(0);

    const handlePromocode = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        setPromocode(inputValue);

        if (inputValue === "NEWUSER") {
            setDiscount(0.1);
        } else {
            setDiscount(0);
        }
    };

    const cartItems = useSelector((state: RootState) => state.cart);

    if (cartItems.length === 0) {
        return (
            <div>
                <h2>Корзина пуста</h2>
            </div>
        )
    }
    const totalAmount = cartItems.reduce((total, cartProduct) => total + cartProduct.price * cartProduct.quantity, 0);
    const finalAmount = totalAmount - totalAmount * discount;


    return(
        <>
        <CartList  />
        <input type="text" value={promocode} onChange={handlePromocode} placeholder="ПРОМОКОД"></input>
        <p>Общая стоимость: {totalAmount} рублей</p>
        <p>Скидка: {discount > 0 ? `${discount * 100}%` : `0%`}</p>
        <p>Итоговая стоимость: {finalAmount.toFixed(2)} рублей</p>
        <Link to='/order'>Перейти к оформлению заказа</Link>
        </>
    )
}