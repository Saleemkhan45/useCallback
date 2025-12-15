import { useState, useCallback } from "react";
import Child from "./Child";

const Parent = () => {
  const [count, setCount] = useState(0);

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  console.log("Parent Render");

  return (
    <div>
      <h2>Count: {count}</h2>
      <Child onIncrement={increment} />
    </div>
  );
};

export default Parent;
