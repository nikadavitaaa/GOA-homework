function IfExample() {
    const isLoggedIn = true;

    let message;
    if (isLoggedIn) {
        message = <p>Welcome</p>;
    } else {
        message = <p>Please log in</p>;
    }

    return (
        <div>
            {message}
        </div>
    );
}

/* JSX-ში მუშაობს expression-ები, და არა განცხადებები(statement) */

export default IfExample;
