import React from "react";
import ReactDOM from "react-dom/client";
import MyComponent from "./component";

function App() {
    return (
        <div>
            <MyComponent />
        </div>
    );
}

const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
