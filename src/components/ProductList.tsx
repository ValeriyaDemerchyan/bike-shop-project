import React from "react";
import { useSelector } from "react-redux";
import ProductItem from "./ProductItem";
import { RootState } from "../store";
import { IProduct } from "../models/IProduct";

const ProductList: React.FC = () => {
    const products = useSelector((state: RootState) => state.products?.products);

    return(
        <div className="cardList">
            {products.map((product: IProduct )=> (
                <ProductItem key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList