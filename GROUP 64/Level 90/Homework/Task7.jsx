import React from "react";

function AgeComponent() {
    const age = 20;

    // If statement-ს JSX ვერ კითხულობს, ამიტომ იწერება ის {JavaScript} - ში
    let result;
    if (age >= 18) {
        result = "Adult";
    } else {
        result = "Minor";
    }

    return (
        <div>
            <h2>Age Check</h2>
            <p>{result}</p>
        </div>
    );
}

export default AgeComponent;
