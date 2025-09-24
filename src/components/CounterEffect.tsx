import React, { useState, useEffect } from "react";

function CounterEffect2() {
  const [count, setCount] = useState(100);

  useEffect(() => {
    document.title = `Count is ${count}`; // Side effect: update title with count
  }, [count]); // Runs every time 'count' changes

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

export default CounterEffect2;
