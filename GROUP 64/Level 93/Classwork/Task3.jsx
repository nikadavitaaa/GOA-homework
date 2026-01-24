import { useState } from "react";

function App() {
    const [number, setNumber] = useState(0);

    const increase = () => {
        setNumber(number + 1);
    };

    const decrease = () => {
        setNumber(number - 1);
    };

    return (
        <div>
            <button onClick={increase}>Add</button>
            <button onClick={decrease}>Subtract</button>
            <p>current num: {number}</p>
        </div>
    );
}

export default App;