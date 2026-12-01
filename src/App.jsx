import React, { useState } from "react";
import "./App.css";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "C",
    "=",
    "+",
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "=") {
      if (expression.trim() === "") {
        setResult("Error");
        return;
      }

      try {
        const calculatedResult = Function(
          `"use strict"; return (${expression})`,
        )();

        setResult(String(calculatedResult));
      } catch (error) {
        setResult("Error");
      }

      return;
    }

    setExpression((prev) => prev + value);
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <input type="text" value={expression} readOnly placeholder="0" />

      <div className="result">{result}</div>

      <div className="buttons">
        {buttons.map((button, index) => (
          <button key={index} onClick={() => handleClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
