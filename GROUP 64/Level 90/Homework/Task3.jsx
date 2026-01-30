import React from "react";

function ImageComponent() {
    const imgUrl = "https://via.placeholder.com/150";

    return (
        <div>
            <h2>img:</h2>

            {/* 
        Variable Attribute JSX-ში:
        src ატრიბუტში {imgUrl} ნიშნავს, რომ React ჩასვამს ცვლადის მნიშვნელობას.
        { }–ის გარეშე, src="imgUrl" მიიღებს ტექსტს "imgUrl", და არა URL-ს.
      */}
            <img src={imgUrl} alt="Example" />

            <p>Variable Attribute საშუალებას გვაძლევს გამოვიყენოთ მონაცემები JSX-ში</p>
        </div>
    );
}

export default ImageComponent;
