import React from "react";

function PanelComponent() {
    // Boolean ცვლადი, რომელშიც წერია მნიშვნელობა
    const isAdmin = true;

    return (
        <div>
            <h2>Panel Example</h2>

            {/*
        Ternary ოპერატორის გამოყენება JSX-ში:
        - condition ? valueIfTrue : valueIfFalse
        - თუ isAdmin არის true, დარენდერდება "Admin panel"
        - თუ isAdmin არის false, დარენდერდება "User panel"
      */}
            <p>{isAdmin ? "Admin panel" : "User panel"}</p>
        </div>
    );
}

export default PanelComponent;
