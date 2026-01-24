export default function App() {
    const username = "Nika";

    return (
        <div>
            {username ? (
                <p>Hello {username}</p>
            ) : (
                <p>Hello World</p>
            )}
        </div>
    );
}