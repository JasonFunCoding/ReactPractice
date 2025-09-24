import { useState } from "react";

function ReRenderExample() {
  const [message1, setMessage1] = useState("Hello1!");

  return (
    <div>
      <p>{message1}</p>
      <button onClick={() => setMessage1("You clicked the button1!")}>
        Change Message
      </button>
    </div>
  );
}

export default ReRenderExample;
