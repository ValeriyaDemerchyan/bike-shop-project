import React from "react";
import { Link } from "react-router-dom";
import cartImage from '../images/cart.png'
import { useSelector } from "react-redux";
import { ICartProduct } from "../models/ICartProduct";

export function Navigation () {
    const cartItems = useSelector((state: { cart: ICartProduct[] }) => state.cart);
    const itemCount = cartItems.length;

    return(
        <nav style={{display: 'flex', justifyContent:'space-between', alignItems:'center', height: 50, backgroundColor:'gray', color:'white', padding: 20 }}>
            <h3 style={{fontWeight:'bold'}}>Bike Store</h3>
            <span>
                <Link style={{margin: 10}} to='/'>Каталог товаров</Link>
                <Link to='/cart'><img className='cartImage' src={cartImage} alt="Cart" />
                {itemCount > 0 && (
                    <span style={{
                        position: 'absolute',
                        top: '30px',
                        right: '15px',
                        backgroundColor: 'red',
                        color: 'white',
                        borderRadius: '50%',
                        width: '15px',
                        height: '15px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '12px',
                      }}>
                        {itemCount}
                      </span>
                )}
                </Link>
            </span>
        </nav>
    )
}