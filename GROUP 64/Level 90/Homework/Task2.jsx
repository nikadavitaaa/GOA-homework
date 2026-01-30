import React from "react";

function TitleComponent() {
    const title = "Welcome to React";

    return (
        <div>
            {/* JSX-ში ყველაფერი, რაც { } შორისაა, აღითქმება როგორც JavaScript */}
            <h1>{title}</h1>
            <p>ეს მაგალითი აჩვენებს, როგორ ჩავამატოთ ცვლადი JSX-ში.</p>
        </div>
    );
}

export default TitleComponent;
