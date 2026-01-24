import { useState } from "react";

function App() {
    const [dataType, setDataType] = useState("users");
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/${dataType}`)
            .then((response) => response.json())
            .then((result) => setData(result));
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