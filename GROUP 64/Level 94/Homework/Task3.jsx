import React, { useState, useEffect } from "react";

function CounterAlert() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (count === 7) {
            alert("Lucky number");
        }

    }, [count]);
    //  effect გაეშვება მხოლოდ მაშინ, როცა count შეიცვლება
    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default CounterAlert;
