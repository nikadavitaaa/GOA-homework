import { useState } from "react";

function App() {
    const [showError, setShowError] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        const username = e.target.username.value;
        const password = e.target.password.value;

        if (password.length < 8) {
            setShowError(true)
        } else {
            setShowError(false)
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Username..." name="username" required />
                <input type="password" placeholder="Password..." name="password" required />
                {showError && <p>Password HAS to be 8 characters or longer</p>}
                <br />
                <br />
                <input type="submit" />
            </form>
        </>
    )

}
export default App;