import { useState, useEffect } from "react";

function App() {
    const [dataType, setDataType] = useState("users");
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/${dataType}`
            );
            const result = await response.json();
            setData(result);
        };

        fetchData();
    }, [dataType]);

    return (
        <div>
            <button onClick={() => setDataType("users")}>Users</button>
            <button onClick={() => setDataType("posts")}>Posts</button>
            <button onClick={() => setDataType("comments")}>Comments</button>

            <hr />

            {data.map((item) => (
                <div key={item.id}>
                    {dataType === "users" && <p>{item.name}</p>}
                    {dataType === "posts" && <p>{item.title}</p>}
                    {dataType === "comments" && <p>{item.email}</p>}
                </div>
            ))}
        </div>
    );
}

export default App;
