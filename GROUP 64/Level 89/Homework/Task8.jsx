import React from "react";

function NoJsxExample() {
    return React.createElement(
        "h1",          // HTML ტეგი რასაც ვქმნით
        null,          // props, მაგრამ ამშემთხვევაში აქ არაფერი გვჭირდება
        "Hello without JSX" // content
    );
}

export default NoJsxExample;
