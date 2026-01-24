import { useState } from "react";

function App() {
    const [user, setUser] = useState("");
    const handleChange = (event) => {
        setUser(event.target.value);
    };

    return (
        <div>
            <input
                type="text"
                value={user}
                onChange={handleChange}
            />
            <p>შეყვანილი ტექსტი: {user}</p>
        </div>
    );
}

export default App;