import { useState } from "react";
import Counter from "./Counter";

function App() {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    return <Counter count={count} increment={increment} />;
}

export default App;
