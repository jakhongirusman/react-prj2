import React, { useState } from "react";

const HomePage = () => {
  const [count, setCount] = useState(0);
  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    if (count > 0) setCount(count - 1);
  }
  return (
    <div>
      <p>Count: {count} </p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default HomePage;
