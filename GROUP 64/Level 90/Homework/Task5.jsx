import React from "react";

function ConditionalText() {
    // Boolean ცვლადი, რომელიც განსაზღვრავს ტექსტის გამოჩენა არგამოჩენას
    const showText = true;

    return (
        <div>
            <h2>Conditional Rendering Example</h2>

            {/*
        && ოპერატორი JSX-ში:
        - თუ showText არის ჭეშმარიტი, <p>ტეგი გამოჩნდება</p>
        - თუ showText არის მცდარი, არაფერი არ დარენდერდება.
        - ეს არის მოკლე გზა conditional rendering-ისთვის
      */}
            {showText && <p>This text is visible</p>}
        </div>
    );
}

export default ConditionalText;
