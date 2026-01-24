import React, { useState } from "react";
import CalculatorUI from "./CalculatorUI";

const CalculatorContainer = () => {
    const [value, setValue] = useState("");

    const handleButtonClick = (btn) => {
        if (btn === "C") {
            setValue("");
        } else if (btn === "=") {
            try {
                setValue(eval(value).toString());
            } catch {
                setValue("Error");
            }
        } else {
            setValue((prev) => prev + btn);
        }
    };

    return <CalculatorUI value={value} onButtonClick={handleButtonClick} />;
};

export default CalculatorContainer;
