import React, { useEffect, useState } from "react";

function Example() {
    const [count, setCount] = useState(0);
    // useEffect გაეშვება რენდერის შემდეგ
    useEffect(() => {
        console.log("Either the Component rendered or count changed");
        document.title = `Count: ${count}`; // ეს ხაზი ამუშავდება როცა count შეიცვლება

    }, [count]);

    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default Example;
