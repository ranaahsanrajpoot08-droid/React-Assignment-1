import React, { useState } from "react";
import "./App.css";

function App() {
  // useState Hook to manage count
  const [count, setCount] = useState(0);

  // Increment count
  const handleIncrement = () => setCount(count + 1);

  // Reset count
  const handleReset = () => setCount(0);

  return (
    <div className="app-container">
  <h1 className="heading">Tasbeeh</h1>
      <h1 className="count-display">{count}</h1>
      <div className="button-container">
        <button className="count-btn green" onClick={handleIncrement}>
          Count
        </button>
        <button className="count-btn red" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;