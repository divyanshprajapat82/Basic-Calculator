import React, { useState } from "react";

function App() {
  const [display, setDisplay] = useState("0");
  const [error, setError] = useState("");

  const [displayOperators, setDisplayOperators] = useState(" ");
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? String(num) : display + num);
    }
  };


  const clear = () => {
    setDisplay("0");
    setDisplayOperators(" ")
    setError("");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);
    if (!isNaN(inputValue)) {
      setDisplayOperators(nextOperation)
      if (previousValue === null) {
        setPreviousValue(inputValue);
      } else if (operation) {
        const currentValue = previousValue || 0;
        const newValue = calculate(currentValue, inputValue, operation);
        if (typeof newValue === "string" && newValue.startsWith("ERROR")) {
          setError(newValue);
          setDisplayOperators("")
          setDisplay("0");
          setPreviousValue(null);
          setOperation(null);
          return
        } else {
          setError("")
          setDisplay(String(newValue));
          setPreviousValue(newValue);
        }
      }
    }


    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "*":
        return firstValue * secondValue;
      case "/":
        if (secondValue == 0) {
          return "ERROR: Cannot divide by 0"
        }
        return firstValue / secondValue
      case "=":
        return secondValue;
      default:
        return secondValue;
    }
  };

  return (
    <div className="w-80 mx-auto mt-12 border-2 border-[#00000031] rounded-xl p-5 bg-gray-100 shadow-md">
      <div className="w-full h-16 relative bg-white border border-gray-300 rounded-lg text-2xl text-right p-3 mb-5 flex items-center justify-end">
        <span className="absolute top-1 text-[12px]">{displayOperators}</span>
        {error ? (
          <span className="text-red-500 text-[15px]">{error}</span>
        ) : (
          display
        )}
      </div>
      <div className=" w-full flex gap-3">
        <div className="w-full grid grid-cols-3 gap-3">
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-red-500 text-white hover:bg-red-600"
            onClick={clear}
          >
            C
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => performOperation("/")}
          >
            /
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => performOperation("*")}
          >
            *
          </button>

          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(7)}
          >
            7
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(8)}
          >
            8
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(9)}
          >
            9
          </button>

          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(4)}
          >
            4
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(5)}
          >
            5
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(6)}
          >
            6
          </button>

          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(1)}
          >
            1
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(2)}
          >
            2
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(3)}
          >
            3
          </button>
          <button
            className="h-12 w-full col-span-2 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(0)}
          >
            0
          </button>
          <button
            className="h-12 w-full border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-white hover:bg-gray-100"
            onClick={() => inputNumber(".")}
          >
            .
          </button>
        </div>
        <div className="w-22 grid grid-cols-1">
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-red-500 text-white hover:bg-red-600"
            onClick={() => performOperation("-")}
          >
            -
          </button>
          <button
            className="h-12 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => performOperation("+")}
          >
            +
          </button>
          <button
            className=" row-span-11 border border-gray-300 rounded-lg text-lg font-bold cursor-pointer transition-colors bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => performOperation("=")}
          >
            =
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;
