import React from "react";

function ConditionalRender() {
    const isLoggedIn = true;
    return <p>{isLoggedIn ? "Welcome" : "Please log in"}</p>;
}

export default ConditionalRender;
