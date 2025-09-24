import { useState } from "react";

function Child({ message }: { message: string }) {
  return <p>Child received: {message}</p>;
}

function ParentWithProps() {
  const [parentMessage, setParentMessage] = useState(
    "Initial message from parent"
  );

  return (
    <div>
      <Child message={parentMessage} />
      <button onClick={() => setParentMessage("Parent message changed!")}>
        Change Parent Message
      </button>
    </div>
  );
}

export default ParentWithProps;
