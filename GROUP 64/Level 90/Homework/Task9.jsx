import React from "react";
import ReactDOM from "react-dom/client";

function Info() {
    return <p>Hello React</p>;
}

// root ელემენტის მოპოვება HTML-დან
const rootElement = document.getElementById("root");

// createRoot ქმნის React root-ს
const root = ReactDOM.createRoot(rootElement);

// .render() არენდერებს ჩვენს JSX-ს DOM-ში
root.render(
    <div>
        {Info()}
        {Info()}
        {Info()}
    </div>
);
