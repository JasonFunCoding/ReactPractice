import { useState } from "react";

function Counter() {
  // Declare a state variable 'count' and a function to update it
  const [count, setCount] = useState(10);

  return (
    <div>
      <p>Count: {count}</p> {/* This will update when 'count' changes */}
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;
