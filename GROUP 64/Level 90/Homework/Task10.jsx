import React from "react";

function ListComponent() {
    const technologies = ["HTML", "CSS", "JavaScript", "React"];

    return (
        <div>
            <h2>Technologies List</h2>
            <ul>
                {/*
            map() ფუნქციის გამოყენება:
            - map() ობიექტში თითოეულ ელემენტს გადაუვლის
            - აბრუნებს ახალ ობიექტს აბრუნებს შესრულებული პირობით
        */}
                {technologies.map((tech, index) => (
                    <li key={index}>{tech}</li>
                ))}
            </ul>
        </div>
    );
}

export default ListComponent;
