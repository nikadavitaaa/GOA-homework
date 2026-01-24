import React from "react";

const CalculatorUI = ({ value, onButtonClick }) => {
    const buttons = [
        "7", "8", "9",
        "4", "5", "6",
        "1", "2", "3",
        "0", "+", "-", "*", "/", "=", "C"
    ];

    return (
        <div className="calculator">
            <input type="text" readOnly value={value} />
            <div className="buttons">
                {buttons.map((btn) => (
                    <button key={btn} onClick={() => onButtonClick(btn)}>
                        {btn}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CalculatorUI;