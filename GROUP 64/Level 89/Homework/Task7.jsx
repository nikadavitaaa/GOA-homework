function ButtonExample() {
    return (
        <div>
            <button
                onClick={() => {
                    // onClick იღებს ფუნქციას
                    // ფუნქცია გამოიძახება onClick-ზე(დაჭერაზე)
                    console.log("Button clicked");
                }}
            >
                Click me
            </button>
        </div>
    );
}

export default ButtonExample;
