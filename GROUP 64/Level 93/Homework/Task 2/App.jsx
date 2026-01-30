import { useState } from "react";
import Input from "./Input";

function App() {
    const [text, setText] = useState("");

    function handleChange(e) {
        setText(e.target.value);
    }

    return (
        <div>
            <Input value={text} onChange={handleChange} />
            <p>{text}</p>
        </div>
    );
}

export default App;
