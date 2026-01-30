import React, { useState } from "react";
import Button from "./Button";

function App() {
    const [count, setCount] = useState(0);
    function incrementCount() {
        setCount(count + 1);
    }

    return (
        <div>
            <p>Count: {count}</p>
            <Button
                label="Increase"
                onClick={incrementCount}
            />
        </div>
    );
}

export default App;
