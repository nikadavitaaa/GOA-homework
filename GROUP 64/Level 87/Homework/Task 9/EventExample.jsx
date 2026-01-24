import React from "react";

function EventExample() {
    const handleClick = () => {
        console.log("Clicked");
    };

    return <button onClick={handleClick}>Click Me</button>;
}

export default EventExample;
