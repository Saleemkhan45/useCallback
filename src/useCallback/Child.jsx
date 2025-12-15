import React from "react";

const Child = ({ onIncrement }) => {
  console.log("Child Render");

  return <button onClick={onIncrement}>Increment</button>;
};

export default React.memo(Child);
