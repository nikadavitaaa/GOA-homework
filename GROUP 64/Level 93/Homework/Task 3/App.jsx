import { useState } from "react";
import List from "./List";

function App() {
    const [items] = useState(["HTML", "CSS", "JavaScript", "React"]);

    return (
        <div>
            <List items={items} />
        </div>
    );
}

export default App;
