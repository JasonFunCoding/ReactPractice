import React, { useState, useEffect } from "react";

function CountEffectComponent() {
  console.log("CountEffectComponent function ran");

  const [count, setCount] = useState(100);
  const [count2, setCount2] = useState(100);

  useEffect(() => {
    document.title = `Count1 is ${count}  Count2 is ${count2}`; // Side effect: update title with count
    console.log("CountEffectComponent useEffect ran");
  }, [count]); // Runs every time 'count' changes, otherwise it won't run

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>

      <p>You clicked {count2} times</p>
      <button onClick={() => setCount2(count2 + 1)}>Click me2</button>
    </div>
  );
}

export default CountEffectComponent;
