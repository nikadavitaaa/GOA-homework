import React from "react";
import Card from "./Card";

function App() {
    return (
        <div>
            <h1>Card Example</h1>

            <Card
                title="React Basics"
                description="This card explains the basics of React components and props."
            />

            <Card
                title="JavaScript"
                description="Learn the fundamentals of JavaScript programming."
            />
        </div>
    );
}
