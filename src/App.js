import { useState } from "react";
import "./style.css"

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count+1);
  }

  const decrement = () => {
    setCount(count-1)
  }

  const reset = () => {
    setCount(0);
  }
  return (
    <div className="container">
      <h1>Counter Application</h1>
      <h2 className="counter">{count}</h2>
      {count === 0 & (
        <p className="message">Minimum limit reached</p>
      )}
      <div className="buttons-group">
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;
