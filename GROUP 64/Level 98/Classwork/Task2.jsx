function App() {
    const myStyle = {
        color: "yellow",
        backgroundColor: "amber",
        textShadow: "5px 3px 25px violet"
    };

    return (
        <div>
            <h1 style={myStyle}>Object variable styling</h1>

            <h2 style={{ background: "red", backgroundColor: "brown", textShadow: "4px 5px 300px blue" }}>Inline   styling</h2>
        </div>
    );
}
export default App;