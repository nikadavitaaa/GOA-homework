function Counter({ count, increment }) {
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={increment}>Increase</button>
        </div>
    );
}

export default Counter;
