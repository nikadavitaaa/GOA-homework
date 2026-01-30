import React from "react";
import Product from "./Product";

function App() {
    return (
        <div>
            <h1>Products List</h1>

            <Product productName="Laptop" price={1200} />
            <Product productName="Smartphone" price={800} />
            <Product productName="Headphones" price={150} />
        </div>
    );
}
