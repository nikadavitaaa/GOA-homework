import React from "react";

function Product(props) {
    return (
        <div>
            <p>Product: {props.productName}</p>
            <p>Price: ${props.price}</p>
        </div>
    );
}

export default Product;
