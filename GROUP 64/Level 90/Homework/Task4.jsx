import React from "react";

function LoginMessage() {
    // Boolean ცვლადი
    const isLoggedIn = true;

    let message;
    if (isLoggedIn) {
        message = "Hello user";
    } else {
        message = "Please log in";
    }

    return (
        <div>
            <p>{message}</p>
        </div>
    );
}

export default LoginMessage;
