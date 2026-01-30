import React, { useState, useEffect } from "react";

function BackgroundColor() {
    const [color, setColor] = useState("white");
    useEffect(() => {
    // ჩვენ ვცვლით DOM-ს, რაც React-ის კონტროლს გარეთაა
        document.body.style.backgroundColor = color;
    }, [color]);

    return (
        <div>
            <h2>background color</h2>
            <button onClick={() => setColor("red")}>Red</button>
            <button onClick={() => setColor("green")}>Green</button>
            <button onClick={() => setColor("blue")}>Blue</button>
            <button onClick={() => setColor("pink")}>Pink</button>
        </div>
    );
}

export default BackgroundColor;
