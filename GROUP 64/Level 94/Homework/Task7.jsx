import { useState, useEffect } from "react";

function AdviceGenerator() {
    const [advice, setAdvice] = useState("");
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        fetch("https://api.adviceslip.com/advice")
            .then((res) => res.json())
            .then((data) => {
                setAdvice(data.slip.advice);
            })
            .catch(() => {
                setAdvice("Could not load advice.");
            });
    }, [counter]);

    return (
        <div>
            <h2>Advice Generator</h2>

            <p>{advice}</p>

            <button onClick={() => setCounter(counter + 1)}>
                New advice
            </button>
        </div>
    );
}

export default AdviceGenerator;
