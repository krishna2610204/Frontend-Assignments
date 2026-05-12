import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const decrement = () => {
    setCount(count + 1);
  };

  const increment = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <button onClick={decrement}>Increase ➕</button>
      <button onClick={increment} style={{ marginLeft: "10px" }}>
        Decrease ➖
      </button>
    </div>
  );
}

export default App;