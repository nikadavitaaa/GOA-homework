import React from "react";
import ReactDOM from "react-dom/client";

function Info() {
    return <p>Hello React</p>;
}

// HTML ფაილში უნდა არსებობდეს root ელემენტი, მაგალითად: <div id="root"></div>
const rootElement = document.getElementById("root");

// createRoot() ქმნის React root-ს, რომელიც მართავს ამ DOM ელემენტს
const root = ReactDOM.createRoot(rootElement);

// .render() აჩვენებს ჩვენს კომპონენტს ეკრანზე
root.render(<Info />);
