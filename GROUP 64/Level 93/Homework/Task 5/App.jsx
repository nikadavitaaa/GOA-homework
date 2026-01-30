import Card from "./Card";

function App() {
    return (
        <div>
            <Card>
                <h2>First Card</h2>
                <p>This is some text</p>
                <button>Action</button>
            </Card>

            <Card>
                <p>Second card content</p>
            </Card>

            <Card>
                <button>Only Button</button>
            </Card>
        </div>
    );
}

export default App;
